import { useEffect, useState } from 'react'
import PasswordField from '../../components/PasswordField'
import { useAuth } from '../../context/AuthContext'
import { useData } from '../../context/DataContext'
import { formatTime, isOnline, timeAgo } from '../../utils/format'

const EMPTY = { name: '', username: '', password: '' }

/*
  La familia solo ve tres datos de cada hijo: el tiempo de uso, si está en línea y la última vez que entró.
  No ve qué señas aprendió ni su avance (eso lo ve el docente).
*/
export default function FamilyHome() {
  const { user } = useAuth()
  const { users, addKid, updateUser, removeUser, getProgress } = useData()
  const kids = users.filter((u) => u.role === 'estudiante' && u.familyId === user.id)

  const [form, setForm] = useState(EMPTY)
  const [msg, setMsg] = useState(null)
  const [resetting, setResetting] = useState(null)
  const [newPass, setNewPass] = useState('')
  const [passMsg, setPassMsg] = useState(null)
  const [confirm, setConfirm] = useState(null)
  const [busy, setBusy] = useState(false)
  const [, setTick] = useState(0)

  // Refresca "En línea" y "Hace X min" cada 15 segundos.
  useEffect(() => {
    const id = setInterval(() => setTick((t) => t + 1), 15000)
    return () => clearInterval(id)
  }, [])

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  // La familia no puede ver la contraseña de su hijo, pero sí cambiarla por una nueva.
  const changePassword = async (e, kid) => {
    e.preventDefault()
    if (newPass.length < 4) return setPassMsg({ id: kid.id, type: 'error', text: 'La contraseña debe tener mínimo 4 caracteres.' })
    const r = await updateUser(kid.id, { password: newPass })
    if (!r.ok) return setPassMsg({ id: kid.id, type: 'error', text: r.error })
    setResetting(null)
    setNewPass('')
    return setPassMsg({ id: kid.id, type: 'ok', text: `Contraseña de ${kid.name} actualizada.` })
  }

  // Pausar o quitar: si el servidor lo rechaza, se avisa en la tarjeta del niño.
  const run = async (kidId, promise) => {
    const r = await promise
    if (!r.ok) setPassMsg({ id: kidId, type: 'error', text: r.error })
    return r
  }

  const add = async (e) => {
    e.preventDefault()
    if (busy) return
    setMsg(null)
    if (!form.name.trim() || !form.username.trim() || !form.password) return setMsg({ type: 'error', text: 'Completa el nombre, el usuario y la contraseña.' })
    if (form.password.length < 4) return setMsg({ type: 'error', text: 'La contraseña debe tener mínimo 4 caracteres.' })
    setBusy(true)
    const r = await addKid({ name: form.name.trim(), username: form.username.trim(), password: form.password })
    setBusy(false)
    if (!r.ok) return setMsg({ type: 'error', text: r.error })
    setForm(EMPTY)
    return setMsg({ type: 'ok', text: `Listo. ${r.user.name} ya puede entrar con su usuario «${r.user.username}».` })
  }

  return (
    <section className="panel wide">
      <h2 className="hi">Hola, {user.name}</h2>
      <p className="sub">Aquí cuidas las cuentas de tus hijos y ves cuánto tiempo usan la plataforma.</p>

      <h3 className="section-title">Mis hijos</h3>
      {kids.length === 0 ? (
        <div className="empty">Aún no agregaste a nadie. Crea la primera cuenta aquí abajo.</div>
      ) : (
        <div className="cards-grid">
          {kids.map((k) => {
            const p = getProgress(k.id)
            const online = k.active && isOnline(p.lastSeen)
            const status = !k.active ? { label: 'Cuenta en pausa', cls: ' warn' } : online ? { label: 'En línea', cls: '' } : { label: 'Fuera de línea', cls: ' off' }
            return (
              <article className="kid" key={k.id}>
                <h3>
                  {k.name}
                  <span className={`badge${status.cls}`}>{status.label}</span>
                </h3>
                <dl className="facts">
                  <div>
                    <dt>Tiempo de uso</dt>
                    <dd>{formatTime(p.seconds)}</dd>
                  </div>
                  <div>
                    <dt>Última vez</dt>
                    <dd>{online ? 'Ahora mismo' : timeAgo(p.lastSeen)}</dd>
                  </div>
                </dl>
                <p className="meta">
                  Usuario: <b>{k.username}</b> · Contraseña: <b>••••</b>{' '}
                  <button type="button" className="linkbtn" onClick={() => { setResetting(resetting === k.id ? null : k.id); setNewPass(''); setPassMsg(null) }}>
                    {resetting === k.id ? 'Cancelar' : 'Cambiar'}
                  </button>
                </p>
                {resetting === k.id && (
                  <form onSubmit={(e) => changePassword(e, k)} noValidate>
                    <PasswordField id={`pass-${k.id}`} label="Nueva contraseña" value={newPass} onChange={(e) => setNewPass(e.target.value)} placeholder="Mínimo 4 caracteres" autoComplete="new-password" />
                    <button type="submit" className="btn-sm primary">Guardar contraseña</button>
                  </form>
                )}
                {passMsg && passMsg.id === k.id && <div className={`status${passMsg.type === 'error' ? ' error' : ''}`} role="status">{passMsg.text}</div>}
                <div className="row-btns">
                  <button type="button" className="btn-sm" onClick={() => run(k.id, updateUser(k.id, { active: !k.active }))}>
                    {k.active ? 'Pausar cuenta' : 'Activar cuenta'}
                  </button>
                  {confirm === k.id ? (
                    <span className="inline-confirm">
                      ¿Seguro?
                      <button type="button" className="btn-sm danger" onClick={async () => { await run(k.id, removeUser(k.id)); setConfirm(null) }}>
                        Sí, quitar
                      </button>
                      <button type="button" className="btn-sm" onClick={() => setConfirm(null)}>
                        No
                      </button>
                    </span>
                  ) : (
                    <button type="button" className="btn-sm danger" onClick={() => setConfirm(k.id)}>
                      Quitar
                    </button>
                  )}
                </div>
              </article>
            )
          })}
        </div>
      )}

      <h3 className="section-title">Agregar un niño o una niña</h3>
      <div className="add-form">
        <form onSubmit={add} noValidate>
          <div className="field">
            <label htmlFor="kid-name">Nombre</label>
            <input id="kid-name" value={form.name} onChange={set('name')} placeholder="Nombre" />
          </div>
          <div className="field">
            <label htmlFor="kid-user">Usuario para entrar</label>
            <input id="kid-user" value={form.username} onChange={set('username')} placeholder="Ej. sofia2" autoComplete="off" />
          </div>
          <PasswordField id="kid-pass" label="Contraseña" value={form.password} onChange={set('password')} placeholder="Mínimo 4 caracteres" autoComplete="new-password" />
          <button type="submit" className="go small" disabled={busy}>
            {busy ? 'Creando…' : 'Crear cuenta'}
          </button>
        </form>
        {msg && <div className={`status${msg.type === 'error' ? ' error' : ''}`} role="status">{msg.text}</div>}
      </div>
    </section>
  )
}
