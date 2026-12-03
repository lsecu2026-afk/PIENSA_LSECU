import { useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import { useData } from '../../context/DataContext'
import { totalLearned } from '../../data/lessons'
import { ROLES } from '../../data/roles'
import { formatTime, timeAgo } from '../../utils/format'

const TABS = [
  ['resumen', 'Resumen'],
  ['docentes', 'Docentes'],
  ['usuarios', 'Usuarios'],
  ['grupos', 'Grupos'],
]

// Tarjeta de un grupo: un docente con sus estudiantes (o los estudiantes que aún no tienen docente).
function GroupCard({ title, subtitle, list, unassigned = false }) {
  const { getProgress } = useData()
  const n = list.length
  const learned = list.reduce((s, x) => s + totalLearned(getProgress(x.id)), 0)
  const seconds = list.reduce((s, x) => s + getProgress(x.id).seconds, 0)
  const last = list.map((x) => getProgress(x.id).lastSeen).filter(Boolean).sort().pop()
  const avg = n ? learned / n : 0
  const avgText = Number.isInteger(avg) ? String(avg) : avg.toFixed(1).replace('.', ',')

  return (
    <article className="kid">
      <h3>
        {title}
        <span className={`badge${unassigned ? ' warn' : ''}`}>
          {n} {n === 1 ? 'estudiante' : 'estudiantes'}
        </span>
      </h3>
      <p className="meta">{subtitle}</p>
      {n === 0 ? (
        <p className="meta">{unassigned ? 'Todos los estudiantes tienen docente.' : 'Todavía no tiene estudiantes.'}</p>
      ) : (
        <>
          <dl className="facts">
            <div>
              <dt>Promedio de señas</dt>
              <dd>{avgText}</dd>
            </div>
            <div>
              <dt>Tiempo de uso</dt>
              <dd>{formatTime(seconds)}</dd>
            </div>
            <div>
              <dt>Última actividad</dt>
              <dd>{timeAgo(last)}</dd>
            </div>
          </dl>
          <p className="meta">{list.map((x) => x.name).join(', ')}</p>
        </>
      )}
    </article>
  )
}

export default function AdminHome() {
  const { user } = useAuth()
  const { users, updateUser, removeUser, getProgress } = useData()
  const [tab, setTab] = useState('resumen')
  const [confirm, setConfirm] = useState(null)
  const [msg, setMsg] = useState(null)

  // Ejecuta una acción del servidor; si la rechaza, se muestra el motivo arriba.
  const run = async (promise) => {
    setMsg(null)
    const r = await promise
    if (!r.ok) setMsg(r.error)
    return r
  }

  const count = (role) => users.filter((u) => u.role === role).length
  const pending = users.filter((u) => u.role === 'docente' && !u.approved)
  const teachers = users.filter((u) => u.role === 'docente' && u.approved)
  const students = users.filter((u) => u.role === 'estudiante')
  const others = users.filter((u) => u.id !== user.id)

  const confirmDelete = (id) =>
    confirm === id ? (
      <span className="inline-confirm">
        ¿Seguro?
        <button type="button" className="btn-sm danger" onClick={async () => { await run(removeUser(id)); setConfirm(null) }}>
          Sí
        </button>
        <button type="button" className="btn-sm" onClick={() => setConfirm(null)}>
          No
        </button>
      </span>
    ) : (
      <button type="button" className="btn-sm danger" onClick={() => setConfirm(id)}>
        Eliminar
      </button>
    )

  return (
    <section className="panel wide">
      <h2 className="hi">Panel de administración</h2>
      <p className="sub">Gestiona las cuentas, aprueba docentes y arma los grupos.</p>

      {msg && <div className="status error" role="alert">{msg}</div>}

      <div className="nav-tabs" role="tablist" aria-label="Secciones">
        {TABS.map(([k, label]) => (
          <button key={k} type="button" role="tab" aria-selected={tab === k} onClick={() => setTab(k)}>
            {label}
            {k === 'docentes' && pending.length > 0 ? ` (${pending.length})` : ''}
          </button>
        ))}
      </div>

      {tab === 'resumen' && (
        <>
          <div className="kpis">
            <div className="kpi"><b>{count('estudiante')}</b><span>Estudiantes</span></div>
            <div className="kpi"><b>{count('familia')}</b><span>Familias</span></div>
            <div className="kpi"><b>{teachers.length}</b><span>Docentes aprobados</span></div>
            <div className="kpi"><b>{pending.length}</b><span>Docentes por aprobar</span></div>
          </div>
        </>
      )}

      {tab === 'docentes' && (
        <>
          <h3 className="section-title">Esperan aprobación</h3>
          {pending.length === 0 ? (
            <div className="empty">No hay solicitudes pendientes.</div>
          ) : (
            <div className="tbl-wrap">
              <table>
                <thead><tr><th>Nombre</th><th>Correo</th><th>Institución</th><th>Acciones</th></tr></thead>
                <tbody>
                  {pending.map((t) => (
                    <tr key={t.id}>
                      <td><b>{t.name}</b></td>
                      <td>{t.email}</td>
                      <td>{t.school || '—'}</td>
                      <td>
                        <div className="row-btns">
                          <button type="button" className="btn-sm primary" onClick={() => run(updateUser(t.id, { approved: true }))}>Aprobar</button>
                          {confirmDelete(t.id)}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          <h3 className="section-title">Docentes aprobados</h3>
          {teachers.length === 0 ? (
            <div className="empty">Aún no hay docentes aprobados.</div>
          ) : (
            <div className="tbl-wrap">
              <table>
                <thead><tr><th>Nombre</th><th>Usuario</th><th>Institución</th><th>Estudiantes</th></tr></thead>
                <tbody>
                  {teachers.map((t) => (
                    <tr key={t.id}>
                      <td><b>{t.name}</b></td>
                      <td>{t.username}</td>
                      <td>{t.school || '—'}</td>
                      <td>{students.filter((s) => s.teacherId === t.id).length}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </>
      )}

      {tab === 'usuarios' && (
        <div className="tbl-wrap">
          <table>
            <thead><tr><th>Nombre</th><th>Rol</th><th>Usuario</th><th>Estado</th><th>Acciones</th></tr></thead>
            <tbody>
              {others.map((u) => (
                <tr key={u.id}>
                  <td><b>{u.name}</b></td>
                  <td>{ROLES[u.role].name}</td>
                  <td>{u.username}</td>
                  <td>
                    {!u.approved ? <span className="badge warn">Por aprobar</span> : u.active ? <span className="badge">Activo</span> : <span className="badge off">En pausa</span>}
                  </td>
                  <td>
                    <div className="row-btns">
                      {/* Las cuentas de administrador no se pausan ni se eliminan (lo impide el servidor) */}
                      {u.role !== 'admin' && u.approved && (
                        <button type="button" className="btn-sm" onClick={() => run(updateUser(u.id, { active: !u.active }))}>
                          {u.active ? 'Pausar' : 'Activar'}
                        </button>
                      )}
                      {u.role !== 'admin' && confirmDelete(u.id)}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'grupos' && (
        <>
          <p className="meta" style={{ marginTop: 14 }}>
            Un grupo es un docente con sus estudiantes. Cada docente solo ve a los estudiantes de su grupo. Aquí ves cómo va cada grupo y asignas a cada
            estudiante a su docente.
          </p>
          <div className="cards-grid">
            {teachers.map((t) => (
              <GroupCard key={t.id} title={t.name} subtitle={t.school || 'Sin institución'} list={students.filter((s) => s.teacherId === t.id)} />
            ))}
            <GroupCard title="Sin grupo" subtitle="Estudiantes que todavía no tienen docente" list={students.filter((s) => !s.teacherId)} unassigned />
          </div>
          <h3 className="section-title">Asignar estudiantes</h3>
          {students.length === 0 ? (
            <div className="empty">Todavía no hay estudiantes.</div>
          ) : (
            <div className="tbl-wrap">
              <table>
                <thead><tr><th>Estudiante</th><th>Familia</th><th>Docente</th><th>Última conexión</th></tr></thead>
                <tbody>
                  {students.map((s) => {
                    const fam = users.find((u) => u.id === s.familyId)
                    return (
                      <tr key={s.id}>
                        <td><b>{s.name}</b></td>
                        <td>{fam ? fam.name : '—'}</td>
                        <td>
                          <select
                            aria-label={`Docente de ${s.name}`}
                            value={s.teacherId || ''}
                            onChange={(e) => run(updateUser(s.id, { teacherId: e.target.value || null }))}
                          >
                            <option value="">Sin grupo</option>
                            {teachers.map((t) => (
                              <option key={t.id} value={t.id}>{t.name}</option>
                            ))}
                          </select>
                        </td>
                        <td>{timeAgo(getProgress(s.id).lastSeen)}</td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          )}
        </>
      )}
    </section>
  )
}
