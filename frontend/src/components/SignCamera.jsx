import { useEffect, useRef, useState } from 'react'
import { MODEL_READY, evaluateSign } from '../ml/recognizer'
import { CheckIcon, CrossIcon } from './Icons'

/*
  Cámara de práctica y de juego. Enciende la cámara de verdad (pide permiso al navegador).
  Funciona en http://localhost y en páginas https. El video no se graba ni se envía: solo se muestra en pantalla.

  Props:
    target    nombre de lo que se debe hacer (por ejemplo "A" o "Rojo")
    onResult  se llama con true (correcto) o false (incorrecto)
    feedback  { type: 'ok' | 'wrong', text } para mostrar el resultado encima de la cámara
    locked    true mientras se muestra un resultado, para que no se toque dos veces

  Mientras MODEL_READY sea false (ver src/ml/recognizer.js) aparece el "Modo de prueba" con botones para simular el resultado.
*/
export default function SignCamera({ target, onResult, feedback = null, locked = false }) {
  const videoRef = useRef(null)
  const streamRef = useRef(null)
  const [state, setState] = useState('starting') // starting | on | error
  const [error, setError] = useState('')
  const [hint, setHint] = useState('')
  const [checking, setChecking] = useState(false)

  useEffect(() => {
    let cancelled = false

    async function start() {
      if (!navigator.mediaDevices?.getUserMedia) {
        setState('error')
        setError('Este navegador no permite usar la cámara.')
        return
      }
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: 'user', width: { ideal: 640 }, height: { ideal: 480 } },
          audio: false,
        })
        if (cancelled) {
          stream.getTracks().forEach((t) => t.stop())
          return
        }
        streamRef.current = stream
        if (videoRef.current) videoRef.current.srcObject = stream
        setState('on')
      } catch (e) {
        setState('error')
        setError(
          e && e.name === 'NotAllowedError'
            ? 'No diste permiso para usar la cámara. Actívalo en el candado de la barra de direcciones.'
            : 'No pudimos encender la cámara. Revisa que esté conectada y que no la use otra aplicación.',
        )
      }
    }

    start()
    return () => {
      cancelled = true
      if (streamRef.current) streamRef.current.getTracks().forEach((t) => t.stop())
    }
  }, [])

  const check = async () => {
    if (!videoRef.current || checking || locked) return
    setChecking(true)
    setHint('')
    try {
      const r = await evaluateSign(videoRef.current, target)
      if (r.status === 'ok') onResult(true)
      else if (r.status === 'wrong') onResult(false)
      else setHint(r.message)
    } finally {
      setChecking(false)
    }
  }

  return (
    <div className="cam">
      <div className="cambox">
        {state === 'starting' && <span>Encendiendo la cámara…</span>}
        {state === 'error' && <span>{error}</span>}
        <video ref={videoRef} autoPlay playsInline muted hidden={state !== 'on'} />
        {state === 'on' && !feedback && <span className="target">Haz la seña de «{target}»</span>}
        {feedback && (
          <div className={`verdict ${feedback.type}`} aria-hidden="true">
            {feedback.type === 'ok' ? <CheckIcon /> : <CrossIcon />}
            <b>{feedback.type === 'ok' ? '¡Correcto!' : 'Incorrecto'}</b>
          </div>
        )}
      </div>

      <p className={`camnote${feedback ? ` ${feedback.type}` : ''}`} role="status" aria-live="polite">
        {feedback ? feedback.text : hint}
      </p>

      {MODEL_READY ? (
        <button type="button" className="go small" onClick={check} disabled={locked || checking || state !== 'on'}>
          {checking ? 'Mirando tu seña…' : 'Comprobar mi seña'}
        </button>
      ) : (
        <div className="demo-bar">
          <p>
            <b>Modo de prueba.</b> El modelo todavía no está entrenado. Usa estos botones para simular lo que diría la cámara.
          </p>
          <div className="row-btns">
            <button type="button" className="btn-sm primary" onClick={() => onResult(true)} disabled={locked}>
              Simular correcto
            </button>
            <button type="button" className="btn-sm danger" onClick={() => onResult(false)} disabled={locked}>
              Simular incorrecto
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
