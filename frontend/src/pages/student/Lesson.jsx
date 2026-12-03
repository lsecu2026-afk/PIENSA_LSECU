import { useEffect, useRef, useState } from 'react'
import { Navigate, useNavigate, useParams } from 'react-router-dom'
import { EyeIcon, EyeOffIcon, StarIcon } from '../../components/Icons'
import { BigVisual, MiniVisual } from '../../components/LessonVisual'
import SignCamera from '../../components/SignCamera'
import SignHelp from '../../components/SignHelp'
import { useAuth } from '../../context/AuthContext'
import { useData } from '../../context/DataContext'
import { LESSONS, MAX_TRIES, MIN_TO_PLAY, countLearned, itemKey } from '../../data/lessons'
import { MODEL_READY } from '../../ml/recognizer'

export default function Lesson() {
  const { leccion } = useParams()
  const { user } = useAuth()
  const { getProgress, toggleLearned, markLearned } = useData()
  const navigate = useNavigate()
  const [sel, setSel] = useState(0)
  const [cam, setCam] = useState(false)
  const [helpOn, setHelpOn] = useState(true)
  const [feedback, setFeedback] = useState(null)
  const [saveError, setSaveError] = useState(null)
  const timer = useRef(null)

  useEffect(() => {
    setSel(0)
    setCam(false)
    setFeedback(null)
    setSaveError(null)
  }, [leccion])

  useEffect(() => () => clearTimeout(timer.current), [])

  const L = LESSONS[leccion]
  if (!L) return <Navigate to="/estudiante" replace />

  const progress = getProgress(user.id)
  const item = L.items[sel] || L.items[0]
  const key = itemKey(leccion, item.id)
  const done = progress.learned.includes(key)
  const n = countLearned(progress, leccion)
  const total = L.items.length
  const pct = Math.round((n / total) * 100)
  const canPlay = n >= MIN_TO_PLAY

  const showFeedback = (f) => {
    clearTimeout(timer.current)
    setFeedback(f)
    timer.current = setTimeout(() => setFeedback(null), 2800)
  }

  // Solo modo de prueba: marca o desmarca la seña a mano.
  const toggle = async () => {
    const r = await toggleLearned(user.id, key)
    setSaveError(r.ok ? null : r.error)
  }

  const choose = (i) => {
    clearTimeout(timer.current)
    setFeedback(null)
    setSel(i)
  }

  // Resultado de la cámara. Si es correcto, la seña queda marcada como aprendida.
  const onResult = async (correct) => {
    if (correct) {
      if (!done) {
        const r = await markLearned(user.id, key)
        if (!r.ok) {
          setSaveError(r.error)
          return showFeedback({ type: 'wrong', text: 'No pudimos guardar tu avance. Inténtalo otra vez.' })
        }
      }
      setSaveError(null)
      showFeedback({ type: 'ok', text: done ? '¡Correcto! Muy bien.' : '¡Correcto! Ya aprendiste esta seña.' })
    } else {
      return showFeedback({
        type: 'wrong',
        text: helpOn ? 'Incorrecto. Mira la ayuda e inténtalo otra vez.' : 'Incorrecto. Muestra la ayuda e inténtalo otra vez.',
      })
    }
  }

  return (
    <section className="panel wide">
      <button className="back" type="button" onClick={() => navigate('/estudiante')}>
        ← Mis lecciones
      </button>
      <h2>{L.name}</h2>

      <div className="lprog">
        <div className="lprog-top">
          <b>
            {n} de {total} aprendidas
          </b>
          <span>{pct}%</span>
        </div>
        <span className="bar big" role="progressbar" aria-valuemin={0} aria-valuemax={total} aria-valuenow={n} aria-label={`Progreso de ${L.name}`}>
          <i style={{ width: `${pct}%` }} />
        </span>
      </div>

      <div className={`playbar${canPlay ? '' : ' locked'}`}>
        <div>
          <b>Jugar con {L.name.toLowerCase()}</b>
          <span>
            {canPlay
              ? `Sin ayuda y con ${MAX_TRIES} oportunidades por seña.`
              : `Aprende ${MIN_TO_PLAY} señas para jugar. Te faltan ${MIN_TO_PLAY - n}.`}
          </span>
        </div>
        <button type="button" className="go small" disabled={!canPlay} onClick={() => navigate(`/estudiante/${leccion}/jugar`)}>
          Jugar
        </button>
      </div>

      <div className="lw">
        <div className="items">
          {L.items.map((it, i) => (
            <button key={it.id} type="button" className="item" aria-pressed={i === sel} onClick={() => choose(i)}>
              {progress.learned.includes(itemKey(leccion, it.id)) && <StarIcon className="ok" />}
              <MiniVisual lesson={leccion} item={it} />
            </button>
          ))}
        </div>

        <div className="detail">
          <div className="dvis">
            <BigVisual lesson={leccion} item={item} />
          </div>
          <h3 className="dname">{item.id}</h3>

          <SignHelp lesson={leccion} item={item} covered={!helpOn} coverText="Ayuda tapada" />
          <button type="button" className="btn2 ghost" onClick={() => setHelpOn((h) => !h)} aria-pressed={!helpOn}>
            {helpOn ? <EyeOffIcon /> : <EyeIcon />}
            {helpOn ? 'Tapar la ayuda' : 'Mostrar la ayuda'}
          </button>

          <div className="dbtns">
            <button type="button" className="btn2" onClick={() => setCam((c) => !c)}>
              {cam ? 'Cerrar la cámara' : 'Practicar con la cámara'}
            </button>
            {MODEL_READY ? (
              // Con el modelo activo, solo la cámara puede marcar una seña como aprendida.
              done && <span className="go small done" role="status">¡Muy bien!</span>
            ) : (
              // Modo de prueba: sin modelo, el botón manual permite probar toda la plataforma.
              <button type="button" className={`go small${done ? ' done' : ''}`} onClick={toggle}>
                {done ? '¡Muy bien!' : 'Ya aprendí esta seña'}
              </button>
            )}
          </div>

          {saveError && <div className="status error" role="alert">{saveError}</div>}

          {cam && <SignCamera target={item.id} onResult={onResult} feedback={feedback} />}
        </div>
      </div>
    </section>
  )
}
