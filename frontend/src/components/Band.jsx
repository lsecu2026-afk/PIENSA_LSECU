import Animal from './Animal'
import { PASTELS } from '../data/animals'

const SEQ = ['A', 'cat', 'B', 'cow', 'C', 'dog', 'D', 'lion', 'E', 'giraffe', 'F', 'bunny', 'G', 'fish', 'H', 'chick', 'I', 'turtle', 'J', 'butterfly']

// Banda animada de letras y animalitos. Se repite dos veces para que el movimiento no tenga cortes.
export default function Band() {
  const tiles = [...SEQ, ...SEQ]
  return (
    <div className="band" aria-hidden="true">
      <div className="track">
        {tiles.map((s, i) => {
          const c = PASTELS[(i % SEQ.length) % PASTELS.length]
          return s.length === 1 ? (
            <span key={i} className="bt" style={{ background: c }}>
              {s}
            </span>
          ) : (
            <span key={i} className="bt pet-tile" style={{ border: `3px solid ${c}` }}>
              <Animal name={s} />
            </span>
          )
        })}
      </div>
    </div>
  )
}
