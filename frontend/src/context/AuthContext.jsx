import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { getToken, request, setToken, setUnauthorizedHandler } from '../services/api'

/*
  SESIÓN
  El servidor entrega un token al iniciar sesión; aquí se guarda y se envía en cada petición (services/api.js).
  Al recargar la página, el token se usa para recuperar al usuario (GET /auth/me).
  Si el servidor rechaza el token (venció, o la cuenta se pausó o eliminó), la sesión se cierra sola.
*/

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [booting, setBooting] = useState(() => !!getToken()) // true mientras se comprueba un token guardado

  const logout = useCallback(() => {
    setToken(null)
    setUser(null)
  }, [])

  useEffect(() => {
    setUnauthorizedHandler(logout)
  }, [logout])

  useEffect(() => {
    if (!getToken()) return
    let cancelled = false
    request('/auth/me')
      .then((u) => !cancelled && setUser(u))
      .catch(() => !cancelled && setToken(null))
      .finally(() => !cancelled && setBooting(false))
    return () => {
      cancelled = true
    }
  }, [])

  const login = useCallback(async (role, username, password) => {
    try {
      const r = await request('/auth/login', { method: 'POST', body: { role, username: username.trim(), password } })
      setToken(r.token)
      setUser(r.user)
      return { ok: true, user: r.user }
    } catch (e) {
      return { ok: false, error: e.message }
    }
  }, [])

  const register = useCallback(async (role, data) => {
    try {
      const r = await request('/auth/register', {
        method: 'POST',
        body: {
          role,
          name: data.name.trim(),
          username: data.username.trim(),
          password: data.password,
          email: data.email ? data.email.trim() : undefined,
          school: data.school ? data.school.trim() : undefined,
        },
      })
      if (r.pending) return { ok: true, pending: true }
      setToken(r.token)
      setUser(r.user)
      return { ok: true, user: r.user }
    } catch (e) {
      return { ok: false, error: e.message }
    }
  }, [])

  const value = useMemo(() => ({ user, booting, login, register, logout }), [user, booting, login, register, logout])
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth debe usarse dentro de AuthProvider')
  return ctx
}
