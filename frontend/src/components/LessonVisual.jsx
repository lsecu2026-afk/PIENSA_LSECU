import Animal from './Animal'

// Cómo se ve cada elemento de una lección (letra, color o animal) en tamaño pequeño y grande.
export function MiniVisual({ lesson, item }) {
  if (lesson === 'abc') return item.id
  if (lesson === 'col')
    return (
      <>
        <span className="sw" style={{ background: item.hex }} />
        <small>{item.id}</small>
      </>
    )
  return (
    <>
      <Animal name={item.key} />
      <small>{item.id}</small>
    </>
  )
}

export function BigVisual({ lesson, item }) {
  if (lesson === 'abc') return <span className="vl">{item.id}</span>
  if (lesson === 'col') return <span className="vc" style={{ background: item.hex }} />
  return <Animal name={item.key} title={item.id} />
}

export function CardVisual({ lesson }) {
  if (lesson === 'abc') return 'A'
  if (lesson === 'col') return <span className="swirl" />
  return <Animal name="cat" />
}
