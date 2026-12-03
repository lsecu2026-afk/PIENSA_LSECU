import { useState } from 'react'
import { Navigate, useNavigate, useParams } from 'react-router-dom'
import { RoleIcon } from '../components/Icons'
import PasswordField from '../components/PasswordField'
import { useAuth } from '../context/AuthContext'
import { DEMO_ACCOUNTS, ROLES } from '../data/roles'

const EMPTY = { name: '', email: '', school: '', username: '', password: '' }

export default function Access() {
  const { rol } = useParams()
  const role = ROLES[rol]
  const navigate = useNavigate()
  const { login, register } = useAuth()
  const [mode, setMode] = useState('login')
  const [form, setForm] = useState(EMPTY)
  const [msg, setMsg] = useState(null)
  const [busy, setBusy] = useState(false)

  if (!role) return <Navigate to="/roles" replace />

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))
  const fail = (text) => setMsg({ type: 'error', text })
  // La cuenta de prueba solo se ofrece en desarrollo, nunca en la versión publicada.
  const demo = import.meta.env.DEV ? DEMO_ACCOUNTS[rol] : null

  const changeMode = (m) => {
    setMode(m)
    setMsg(null)
  }

  const submit = async (e) => {
    e.preventDefault()
    if (busy) return
    setMsg(null)
    if (!form.username.trim() || !form.password) return fail('Escribe tu usuario y tu contraseña para continuar.')

    if (mode === 'login') {
      setBusy(true)
      const r = await login(rol, form.username, form.password)
      setBusy(false)
      if (!r.ok) return fail(r.error)
      return navigate(role.home)
    }

    if (!form.name.trim()) return fail('Escribe tu nombre.')
    if ((rol === 'familia' || rol === 'docente') && !/^\S+@\S+\.\S+$/.test(form.email.trim())) return fail('Escribe un correo válido.')
    if (form.password.length < 4) return fail('La contraseña debe tener mínimo 4 caracteres.')

    setBusy(true)
    const r = await register(rol, form)
    setBusy(false)
    if (!r.ok) return fail(r.error)
    if (r.pending) {
      setForm(EMPTY)
      setMode('login')
      return setMsg({ type: 'ok', text: 'Solicitud enviada. Cuando un administrador la apruebe, podrás entrar con tu usuario.' })
    }
    return navigate(role.home)
  }

  const notice = mode === 'login' ? (role.canRegister ? '' : role.noReg) : role.notice

  return (
    <section className="access">
      <div className="side" style={{ '--rc': role.color }}>
        <span className={`ico${role.light ? ' light' : ''}`}>
          <RoleIcon name={role.icon} />
        </span>
        <h3>{role.name}</h3>
        <ul>
          {role.sees.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </div>

      <div className="form-card">
        <button className="back" type="button" onClick={() => navigate('/roles')}>
          ← Cambiar rol
        </button>
        <h2>{mode === 'login' ? role.title : 'Crea tu cuenta'}</h2>
        <p className="sub">{mode === 'login' ? role.sub : 'Completa tus datos para empezar.'}</p>

        {role.canRegister && (
          <div className="tabs" role="tablist" aria-label="Acceso">
            <button type="button" role="tab" aria-selected={mode === 'login'} onClick={() => changeMode('login')}>
              Ya tengo cuenta
            </button>
            <button type="button" role="tab" aria-selected={mode === 'register'} onClick={() => changeMode('register')}>
              Soy nuevo
            </button>
          </div>
        )}

        {notice && <div className="notice">{notice}</div>}

        <form onSubmit={submit} noValidate>
          {mode === 'register' && (
            <>
              <div className="field">
                <label htmlFor="name">Nombre completo</label>
                <input id="name" value={form.name} onChange={set('name')} placeholder="Nombre y apellido" autoComplete="name" />
              </div>
              {(rol === 'familia' || rol === 'docente') && (
                <div className="field">
                  <label htmlFor="email">Correo electrónico</label>
                  <input id="email" type="email" value={form.email} onChange={set('email')} placeholder="nombre@correo.com" autoComplete="email" />
                </div>
              )}
              {rol === 'docente' && (
                <div className="field">
                  <label htmlFor="school">Institución</label>
                  <input id="school" value={form.school} onChange={set('school')} placeholder="Escuela o unidad educativa" />
                </div>
              )}
            </>
          )}
          <div className="field">
            <label htmlFor="username">Usuario</label>
            <input
              id="username"
              value={form.username}
              onChange={set('username')}
              placeholder={mode === 'login' ? 'Escribe tu usuario' : 'Elige un usuario'}
              autoComplete="username"
            />
          </div>
          <PasswordField
            id="password"
            value={form.password}
            onChange={set('password')}
            placeholder={mode === 'login' ? 'Escribe tu contraseña' : 'Mínimo 4 caracteres'}
            autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
          />
          <button className="go" type="submit" disabled={busy}>
            {busy ? 'Un momento…' : mode === 'login' ? 'Entrar' : rol === 'docente' ? 'Pedir acceso' : 'Crear mi cuenta'}
          </button>
        </form>

        {msg && <div className={`status${msg.type === 'error' ? ' error' : ''}`} role="status">{msg.text}</div>}

        {mode === 'login' && demo && (
          <div className="demo">
            <span>
              Cuenta de prueba: <b>{demo.username}</b> / <b>{demo.password}</b>
            </span>
            <button type="button" className="linkbtn" onClick={() => setForm((f) => ({ ...f, username: demo.username, password: demo.password }))}>
              Usar
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
