import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { request } from '../services/api'
import { useAuth } from './AuthContext'

/*
  DATOS (desde el servidor)
  Carga lo que cada rol puede ver (el servidor decide, no la pantalla):
    estudiante -> su propio progreso
    familia    -> sus hijos, con tiempo y última conexión (sin señas)
    docente    -> los estudiantes de su grupo, con todo su progreso
    admin      -> todas las cuentas y el progreso de todos los estudiantes
  Las pantallas usan useData() y no saben de dónde vienen los datos.
  Familia, docente y admin se refrescan solos cada 15 segundos (así se ve quién está en línea).
*/

const DataContext = createContext(null)
const EMPTY_PROGRESS = { learned: [], seconds: 0, lastSeen: null }
const REFRESH_MS = 15000

export function DataProvider({ children }) {
  const { user } = useAuth()
  const userId = user?.id
  const role = user?.role

  const [users, setUsers] = useState([])
  const [progress, setProgress] = useState({})
  const [ready, setReady] = useState(false) // ya llegó la primera carga
  const [error, setError] = useState(null) // la primera carga falló

  const refresh = useCallback(async () => {
    if (!userId) return
    try {
      if (role === 'estudiante') {
        const p = await request('/progress/me')
        setProgress({ [userId]: p })
      } else {
        const [u, p] = await Promise.all([request('/users'), request('/progress')])
        setUsers(u)
        setProgress(Object.fromEntries(p.map((x) => [x.userId, x])))
      }
      setError(null)
      setReady(true)
    } catch (e) {
      // Si ya había datos, se conservan; solo se avisa si ni siquiera hubo primera carga.
      setError((prev) => prev ?? e.message)
    }
  }, [userId, role])

  // Al cambiar de usuario (entrar o salir) se empieza de cero.
  useEffect(() => {
    setUsers([])
    setProgress({})
    setReady(false)
    setError(null)
    if (!userId) return undefined
    refresh()
    if (role === 'estudiante') return undefined
    const id = setInterval(() => {
      if (!document.hidden) refresh()
    }, REFRESH_MS)
    return () => clearInterval(id)
  }, [userId, role, refresh])

  // Ejecuta una acción del servidor y devuelve { ok } o { ok:false, error } para que la pantalla lo muestre.
  const act = useCallback(
    async (fn) => {
      try {
        const data = await fn()
        await refresh()
        return { ok: true, data }
      } catch (e) {
        return { ok: false, error: e.message }
      }
    },
    [refresh],
  )

  // Familia: crea la cuenta de un niño.
  const addKid = useCallback((data) => act(() => request('/users', { method: 'POST', body: data })).then((r) => (r.ok ? { ok: true, user: r.data } : r)), [act])

  // Admin y familia: cambios permitidos { active, approved, teacherId, password } (el servidor revisa quién puede qué).
  const updateUser = useCallback((id, patch) => act(() => request(`/users/${id}`, { method: 'PATCH', body: patch })), [act])

  const removeUser = useCallback((id) => act(() => request(`/users/${id}`, { method: 'DELETE' })), [act])

  // Estudiante. El servidor devuelve su progreso actualizado.
  const setMine = useCallback((p) => setProgress((cur) => ({ ...cur, [p.userId]: p })), [])

  const markLearned = useCallback(
    async (id, key) => {
      try {
        setMine(await request('/progress/me/learned', { method: 'POST', body: { key } }))
        return { ok: true }
      } catch (e) {
        return { ok: false, error: e.message }
      }
    },
    [setMine],
  )

  // Solo modo de prueba: el servidor rechaza quitar señas si ALLOW_MANUAL_LEARNED=false.
  const toggleLearned = useCallback(
    async (id, key) => {
      const has = (progress[id] || EMPTY_PROGRESS).learned.includes(key)
      try {
        setMine(
          has
            ? await request(`/progress/me/learned/${encodeURIComponent(key)}`, { method: 'DELETE' })
            : await request('/progress/me/learned', { method: 'POST', body: { key } }),
        )
        return { ok: true }
      } catch (e) {
        return { ok: false, error: e.message }
      }
    },
    [progress, setMine],
  )

  // Latido de uso: el servidor suma el tiempo con la diferencia entre latidos.
  const heartbeat = useCallback(() => request('/progress/me/heartbeat', { method: 'POST' }).catch(() => {}), [])

  const value = useMemo(
    () => ({
      users,
      ready,
      error,
      refresh,
      getProgress: (id) => {
        const p = progress[id]
        return p ? { learned: p.learned || [], seconds: p.seconds || 0, lastSeen: p.lastSeen || null } : EMPTY_PROGRESS
      },
      addKid,
      updateUser,
      removeUser,
      markLearned,
      toggleLearned,
      heartbeat,
    }),
    [users, ready, error, refresh, progress, addKid, updateUser, removeUser, markLearned, toggleLearned, heartbeat],
  )

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>
}

export function useData() {
  const ctx = useContext(DataContext)
  if (!ctx) throw new Error('useData debe usarse dentro de DataProvider')
  return ctx
}
