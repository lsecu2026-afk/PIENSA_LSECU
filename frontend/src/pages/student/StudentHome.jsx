import { useNavigate } from 'react-router-dom'
import { CardVisual } from '../../components/LessonVisual'
import { StarIcon } from '../../components/Icons'
import { useAuth } from '../../context/AuthContext'
import { useData } from '../../context/DataContext'
import { LESSON_KEYS, LESSONS, countLearned, totalLearned } from '../../data/lessons'

export default function StudentHome() {
  const { user } = useAuth()
  const { getProgress } = useData()
  const navigate = useNavigate()
  const progress = getProgress(user.id)

  return (
    <section className="panel wide">
      <h2 className="hi">¡Hola, {user.name}!</h2>
      <p className="sub">¿Qué quieres aprender hoy?</p>
      <span className="stars">
        <StarIcon />
        <span>{totalLearned(progress)} señas aprendidas</span>
      </span>

      <div className="lessons">
        {LESSON_KEYS.map((k) => {
          const L = LESSONS[k]
          const n = countLearned(progress, k)
          const t = L.items.length
          return (
            <button key={k} type="button" className="lcard" style={{ '--lc': L.color }} onClick={() => navigate(`/estudiante/${k}`)}>
              <span className="lbig">
                <CardVisual lesson={k} />
              </span>
              <span className="lname">{L.name}</span>
              <span className="lintro">{L.intro}</span>
              <span className="bar">
                <i style={{ width: `${Math.round((n / t) * 100)}%` }} />
              </span>
              <span className="lcount">
                {n} de {t}
              </span>
            </button>
          )
        })}
      </div>
    </section>
  )
}
