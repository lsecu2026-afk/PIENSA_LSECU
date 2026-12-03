import { useEffect } from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useData } from '../context/DataContext'
import { ROLES } from '../data/roles'

const BEAT_MS = 10000
const IDLE_MS = 90000 // sin tocar ni mover nada por más de esto, no se cuenta tiempo

// Avisa al servidor cada 10 segundos que el estudiante está usando la plataforma.
// El servidor calcula el tiempo con la diferencia entre avisos, así varias pestañas no cuentan doble.
// Solo avisa si la pestaña está visible y hubo actividad reciente.
function UsageTimer() {
  const { heartbeat } = useData()
  useEffect(() => {
    let lastActivity = Date.now()
    const onActivity = () => {
      lastActivity = Date.now()
    }
    const events = ['pointerdown', 'pointermove', 'keydown', 'touchstart', 'scroll']
    events.forEach((ev) => window.addEventListener(ev, onActivity, { passive: true }))

    heartbeat() // al entrar o recargar queda "En línea" de inmediato

    const id = setInterval(() => {
      if (!document.hidden && Date.now() - lastActivity <= IDLE_MS) heartbeat()
    }, BEAT_MS)

    return () => {
      clearInterval(id)
      events.forEach((ev) => window.removeEventListener(ev, onActivity))
    }
  }, [heartbeat])
  return null
}

// Solo deja pasar a quien tiene sesión y el rol correcto (el servidor también lo comprueba en cada petición).
// Espera a que lleguen los datos antes de mostrar la pantalla, para que no se vea vacía ni redirija mal.
export default function Protected({ role, children }) {
  const { user, booting } = useAuth()
  const { ready, error, refresh } = useData()

  if (booting) return <p className="sub" role="status">Cargando…</p>
  if (!user) return <Navigate to="/roles" replace />
  if (user.role !== role) return <Navigate to={ROLES[user.role].home} replace />

  if (!ready) {
    return error ? (
      <section className="panel">
        <div className="status error" role="alert">{error}</div>
        <button type="button" className="go small" onClick={refresh}>Reintentar</button>
      </section>
    ) : (
      <p className="sub" role="status">Cargando…</p>
    )
  }

  return (
    <>
      {role === 'estudiante' && <UsageTimer />}
      {children}
    </>
  )
}
