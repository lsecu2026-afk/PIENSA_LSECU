// Señas válidas. Debe coincidir con frontend/src/data/lessons.js
const LETTERS = 'ABCDEFGHIJKLMNÑOPQRSTUVWXYZ'.split('')
const COLORS = ['Rojo', 'Naranja', 'Amarillo', 'Verde', 'Celeste', 'Azul', 'Morado', 'Rosado', 'Café', 'Negro', 'Blanco', 'Gris']
const ANIMALS = ['Gato', 'Vaca', 'Perro', 'León', 'Jirafa', 'Conejo', 'Pez', 'Pollito', 'Tortuga', 'Mariposa']

export const VALID_SIGNS = new Set<string>([
  ...LETTERS.map((l) => `abc:${l}`),
  ...COLORS.map((c) => `col:${c}`),
  ...ANIMALS.map((a) => `ani:${a}`),
])
