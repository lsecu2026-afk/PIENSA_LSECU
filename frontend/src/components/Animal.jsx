import { PETS } from '../data/animals'

// Muestra un animalito. Uso: <Animal name="cat" className="pet p1" />
export default function Animal({ name, className = '', title }) {
  const c = PETS[name]
  if (!c) return null
  return (
    <svg
      className={className}
      viewBox="0 0 100 100"
      style={{ '--c1': c[0], '--c2': c[1] }}
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <use href={`#p-${name}`} />
    </svg>
  )
}
