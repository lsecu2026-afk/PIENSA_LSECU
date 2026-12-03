import { useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import { useData } from '../../context/DataContext'
import { LESSON_KEYS, LESSONS, countLearned, learnedIn, totalLearned } from '../../data/lessons'
import { formatTime, timeAgo } from '../../utils/format'

export default function TeacherHome() {
  const { user } = useAuth()
  const { users, getProgress } = useData()
  const students = users.filter((u) => u.role === 'estudiante' && u.teacherId === user.id)
  const [selId, setSelId] = useState(null)
  const selected = students.find((s) => s.id === selId) || null

  const totalSeconds = students.reduce((n, s) => n + getProgress(s.id).seconds, 0)
  // Promedio = (señas aprendidas por todos los estudiantes sumadas) ÷ (número de estudiantes del grupo)
  const totalSigns = students.reduce((n, s) => n + totalLearned(getProgress(s.id)), 0)
  const avg = students.length ? totalSigns / students.length : 0
  const avgText = Number.isInteger(avg) ? String(avg) : avg.toFixed(1).replace('.', ',')

  return (
    <section className="panel wide">
      <h2 className="hi">Hola, {user.name}</h2>
      <p className="sub">Así va tu grupo{user.school ? ` de ${user.school}` : ''}.</p>

      <div className="kpis">
        <div className="kpi">
          <b>{students.length}</b>
          <span>Estudiantes</span>
        </div>
        <div className="kpi">
          <b>{avgText}</b>
          <span>Señas aprendidas por estudiante (promedio)</span>
          <small>
            {totalSigns} señas aprendidas en total ÷ {students.length} {students.length === 1 ? 'estudiante' : 'estudiantes'}
          </small>
        </div>
        <div className="kpi">
          <b>{formatTime(totalSeconds)}</b>
          <span>Tiempo total de uso del grupo</span>
        </div>
      </div>

      <h3 className="section-title">Estudiantes</h3>
      {students.length === 0 ? (
        <div className="empty">Todavía no tienes estudiantes. El administrador los asigna a tu grupo.</div>
      ) : (
        <div className="tbl-wrap">
          <table>
            <thead>
              <tr>
                <th>Estudiante</th>
                {LESSON_KEYS.map((k) => (
                  <th key={k}>{LESSONS[k].name}</th>
                ))}
                <th>Tiempo de uso</th>
                <th>Última conexión</th>
              </tr>
            </thead>
            <tbody>
              {students.map((s) => {
                const p = getProgress(s.id)
                return (
                  <tr key={s.id} className={`click${s.id === selId ? ' sel' : ''}`} onClick={() => setSelId(s.id === selId ? null : s.id)}>
                    <td>
                      <b>{s.name}</b>
                    </td>
                    {LESSON_KEYS.map((k) => {
                      const n = countLearned(p, k)
                      const t = LESSONS[k].items.length
                      return (
                        <td key={k}>
                          <small>
                            {n} de {t}
                          </small>
                          <span className="bar">
                            <i style={{ width: `${Math.round((n / t) * 100)}%` }} />
                          </span>
                        </td>
                      )
                    })}
                    <td>{formatTime(p.seconds)}</td>
                    <td>{timeAgo(p.lastSeen)}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}

      {selected && (
        <div className="detail-box">
          <h3 className="section-title" style={{ marginTop: 0 }}>
            Lo que aprendió {selected.name}
          </h3>
          {LESSON_KEYS.map((k) => {
            const items = learnedIn(getProgress(selected.id), k)
            return (
              <div key={k} style={{ marginTop: 10 }}>
                <b>
                  {LESSONS[k].name} ({items.length} de {LESSONS[k].items.length})
                </b>
                {items.length ? (
                  <div className="chips">
                    {items.map((it) => (
                      <span className="chip" key={it.id}>
                        {it.id}
                      </span>
                    ))}
                  </div>
                ) : (
                  <p className="meta">Todavía no aprende ninguna.</p>
                )}
              </div>
            )
          })}
        </div>
      )}
      {students.length > 0 && !selected && <p className="meta" style={{ marginTop: 10 }}>Toca a un estudiante para ver todo lo que aprendió.</p>}
    </section>
  )
}
