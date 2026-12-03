// Contenido de las lecciones. Para agregar una seña, agrega un elemento a la lista.
export const LETTERS = 'ABCDEFGHIJKLMNÑOPQRSTUVWXYZ'.split('')

export const COLORS = [
  { id: 'Rojo', hex: '#FF6B6B' },
  { id: 'Naranja', hex: '#FFA94D' },
  { id: 'Amarillo', hex: '#FFD43B' },
  { id: 'Verde', hex: '#69DB7C' },
  { id: 'Celeste', hex: '#74C0FC' },
  { id: 'Azul', hex: '#4C8DF6' },
  { id: 'Morado', hex: '#B197FC' },
  { id: 'Rosado', hex: '#FFA8D1' },
  { id: 'Café', hex: '#A9744F' },
  { id: 'Negro', hex: '#343A40' },
  { id: 'Blanco', hex: '#FFFFFF' },
  { id: 'Gris', hex: '#ADB5BD' },
]

export const ANIMALS = [
  { key: 'cat', id: 'Gato' },
  { key: 'cow', id: 'Vaca' },
  { key: 'dog', id: 'Perro' },
  { key: 'lion', id: 'León' },
  { key: 'giraffe', id: 'Jirafa' },
  { key: 'bunny', id: 'Conejo' },
  { key: 'fish', id: 'Pez' },
  { key: 'chick', id: 'Pollito' },
  { key: 'turtle', id: 'Tortuga' },
  { key: 'butterfly', id: 'Mariposa' },
]

export const LESSON_KEYS = ['abc', 'col', 'ani']

// Reglas del juego (se cambian aquí):
// - MIN_TO_PLAY: cuántas señas debe haber aprendido el niño en una lección para desbloquear el juego.
//   El juego usa las señas que ya aprendió; si aprendió todas, juega con todas.
// - MAX_TRIES: oportunidades que tiene en cada seña antes de volver al inicio.
export const MIN_TO_PLAY = 3
export const MAX_TRIES = 3

export const LESSONS = {
  abc: { key: 'abc', name: 'Abecedario', intro: 'Aprende cada letra en señas', color: 'var(--pa-lav)', items: LETTERS.map((l) => ({ id: l })) },
  col: { key: 'col', name: 'Colores', intro: 'Descubre los colores', color: 'var(--pa-yellow)', items: COLORS },
  ani: { key: 'ani', name: 'Animales', intro: 'Conoce a los animalitos', color: 'var(--pa-pink)', items: ANIMALS },
}

// Identificador único de una seña dentro del progreso, por ejemplo "abc:A"
export const itemKey = (lesson, id) => `${lesson}:${id}`

export function learnedIn(progress, lessonKey) {
  const learned = progress?.learned || []
  return LESSONS[lessonKey].items.filter((it) => learned.includes(itemKey(lessonKey, it.id)))
}

export function countLearned(progress, lessonKey) {
  return learnedIn(progress, lessonKey).length
}

export function totalLearned(progress) {
  return LESSON_KEYS.reduce((n, k) => n + countLearned(progress, k), 0)
}
