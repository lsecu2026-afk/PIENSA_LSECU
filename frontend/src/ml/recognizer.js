/*
  RECONOCIMIENTO DE SEÑAS (pendiente de entrenar)

  Esta es la única parte que se cambia cuando el modelo esté listo.
  La cámara (components/SignCamera.jsx) ya llama a evaluateSign() cuando el niño toca "Comprobar mi seña",
  y las pantallas ya muestran "Correcto" o "Incorrecto" con el resultado.

  MODEL_READY = false  -> la cámara muestra un recuadro amarillo "Modo de prueba" con dos botones
                          (Simular correcto / Simular incorrecto) para poder probar toda la plataforma sin modelo.
  MODEL_READY = true   -> se oculta el modo de prueba y se usa evaluateSign() de verdad.

  Contrato de la respuesta de evaluateSign(video, target):
    { status: 'ok' | 'wrong' | 'no-hand' | 'no-model', message: string }
      ok       -> la seña es la que se pidió (cuenta como correcto)
      wrong    -> se vio una mano pero no es esa seña (cuenta como incorrecto)
      no-hand  -> no se ve la mano (no gasta una oportunidad, solo se avisa)
      no-model -> todavía no hay modelo

  Plan para cuando se entrene:
    1. loadModel(): cargar el modelo (TensorFlow.js) y MediaPipe Hands una sola vez.
    2. evaluateSign(): tomar varios fotogramas seguidos (por ejemplo durante 1 segundo), sacar los 21 puntos
       de la mano, pasarlos al modelo y decidir por mayoría. Si la seña detectada es "target" con buena
       confianza devuelve 'ok'; si es otra devuelve 'wrong'; si no hay mano devuelve 'no-hand'.
    3. Cambiar MODEL_READY a true.
*/

export const MODEL_READY = false

let model = null

export async function loadModel() {
  // Aquí se cargará el modelo, por ejemplo: model = await tf.loadLayersModel('/models/lsecu/model.json')
  return model
}

export async function evaluateSign(videoElement, target) {
  void videoElement
  void target
  return {
    status: 'no-model',
    message: 'El reconocimiento de señas aún no está entrenado.',
  }
}
