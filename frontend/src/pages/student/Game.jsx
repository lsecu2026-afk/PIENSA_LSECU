import { useEffect, useRef, useState } from 'react'
import { Navigate, useNavigate, useParams } from 'react-router-dom'
import { HeartIcon, StarIcon } from '../../components/Icons'
import { BigVisual } from '../../components/LessonVisual'
import SignCamera from '../../components/SignCamera'
import SignHelp from '../../components/SignHelp'
import { useAuth } from '../../context/AuthContext'
import { useData } from '../../context/DataContext'
import { LESSONS, MAX_TRIES, MIN_TO_PLAY, learnedIn } from '../../data/lessons'

/*
  JUEGO
  - Usa las señas que el niño ya aprendió en esa lección, en el orden de la lección (empieza por la primera, por ejemplo la A).
  - La ayuda (imagen o gif) está tapada todo el tiempo.
  - Cada seña da MAX_TRIES oportunidades. Si acierta, pasa a la siguiente. Si las gasta todas, vuelve al inicio.
  - La barra de abajo muestra cuántas señas lleva superadas en esta vuelta.
*/
export default function Game() {
  const { leccion } = useParams()
  // El key reinicia todo el estado del juego si cambia la lección en la URL.
  return <GameRound key={leccion} leccion={leccion} />
}

function GameRound({ leccion }) {
  const { user } = useAuth()
  const { getProgress } = useData()
  const navigate = useNavigate()

  const [idx, setIdx] = useState(0)
  const [tries, setTries] = useState(MAX_TRIES)
  const [phase, setPhase] = useState('play') // play | won
  const [feedback, setFeedback] = useState(null)
  const [locked, setLocked] = useState(false)
  const timer = useRef(null)

  useEffect(() => () => clearTimeout(timer.current), [])

  const L = LESSONS[leccion]
  if (!L) return <Navigate to="/estudiante" replace />
  const items = learnedIn(getProgress(user.id), leccion)
  if (items.length < MIN_TO_PLAY) return <Navigate to={`/estudiante/${leccion}`} replace />

  const total = items.length
  // Al ganar, idx llega a total (una posición después de la última); se limita para que item nunca sea undefined.
  const item = items[Math.min(idx, total - 1)]
  const pct = Math.round((idx / total) * 100)

  const later = (fn, ms) => {
    clearTimeout(timer.current)
    timer.current = setTimeout(fn, ms)
  }

  const onResult = (correct) => {
    if (locked || phase !== 'play') return
    setLocked(true)

    if (correct) {
      setFeedback({ type: 'ok', text: '¡Muy bien! Pasas a la siguiente.' })
      later(() => {
        setFeedback(null)
        setLocked(false)
        setTries(MAX_TRIES)
        setIdx(idx + 1)
        if (idx + 1 >= total) setPhase('won')
      }, 1300)
      return
    }

    const left = tries - 1
    setTries(left)
    if (left > 0) {
      setFeedback({ type: 'wrong', text: `Incorrecto. ${left === 1 ? 'Te queda 1 oportunidad.' : `Te quedan ${left} oportunidades.`}` })
      later(() => {
        setFeedback(null)
        setLocked(false)
      }, 1500)
    } else {
      setFeedback({ type: 'wrong', text: `Se acabaron las oportunidades. Volvemos al inicio (${items[0].id}).` })
      later(() => {
        setFeedback(null)
        setLocked(false)
        setIdx(0)
        setTries(MAX_TRIES)
      }, 2300)
    }
  }

  const playAgain = () => {
    clearTimeout(timer.current)
    setIdx(0)
    setTries(MAX_TRIES)
    setFeedback(null)
    setLocked(false)
    setPhase('play')
  }

  return (
    <section className="panel wide">
      <button className="back" type="button" onClick={() => navigate(`/estudiante/${leccion}`)}>
        ← Volver a la lección
      </button>

      <div className="game-head">
        <h2>Jugando: {L.name}</h2>
        {phase === 'play' && (
          <div className="hearts" role="img" aria-label={`Oportunidades: ${tries} de ${MAX_TRIES}`}>
            {Array.from({ length: MAX_TRIES }, (_, i) => (
              <HeartIcon key={i} filled={i < tries} />
            ))}
          </div>
        )}
      </div>

      {phase === 'won' ? (
        <div className="won">
          <div className="stars-row" aria-hidden="true">
            <StarIcon />
            <StarIcon />
            <StarIcon />
          </div>
          <h3>¡Lo lograste!</h3>
          <p className="sub">Superaste las {total} señas de {L.name.toLowerCase()} sin ayuda.</p>
          <div className="row-btns" style={{ justifyContent: 'center' }}>
            <button type="button" className="go small" onClick={playAgain}>
              Jugar otra vez
            </button>
            <button type="button" className="btn2" onClick={() => navigate(`/estudiante/${leccion}`)}>
              Volver a la lección
            </button>
          </div>
        </div>
      ) : (
        <div className="game-grid">
          <div className="prompt">
            <p className="sub">Haz la seña de</p>
            <div className="dvis">
              <BigVisual lesson={leccion} item={item} />
            </div>
            <h3 className="dname">{item.id}</h3>
            <SignHelp lesson={leccion} item={item} covered coverText="Ayuda tapada. ¡Tú puedes!" />
          </div>
          <SignCamera target={item.id} onResult={onResult} feedback={feedback} locked={locked} />
        </div>
      )}

      <div className="gprog">
        <div className="lprog-top">
          <b>
            Vas {idx} de {total}
          </b>
          <span>{pct}%</span>
        </div>
        <span className="bar big" role="progressbar" aria-valuemin={0} aria-valuemax={total} aria-valuenow={idx} aria-label="Progreso del juego">
          <i style={{ width: `${pct}%` }} />
        </span>
      </div>
    </section>
  )
}
