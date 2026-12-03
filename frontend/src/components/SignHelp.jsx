import { useState } from 'react'
import { EyeOffIcon } from './Icons'

/*
  AYUDA DE LA SEÑA (imagen o gif)
  Busca el archivo en la carpeta  public/signs/  con este nombre:  <lección>-<nombre>.<extensión>
    Abecedario:  abc-a.gif, abc-b.gif ... abc-n.gif, abc-enie.gif (la Ñ), abc-o.gif ...
    Colores:     col-rojo.gif, col-azul.png, col-cafe.jpg ...
    Animales:    ani-gato.gif, ani-leon.webp ...
  Extensiones que acepta: gif, webp, png, jpg. Si el archivo no existe, se muestra un recuadro con el nombre que debe tener.
  La ayuda se puede tapar (covered = true), por ejemplo en el juego.
*/

const EXTS = ['gif', 'webp', 'png', 'jpg']

export function signSlug(id) {
  return id
    .replace(/[Ññ]/g, 'enie')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
}

export const signBase = (lesson, id) => `/signs/${lesson}-${signSlug(id)}`

function Media({ base, label }) {
  const [i, setI] = useState(0)
  if (i >= EXTS.length) {
    return (
      <div className="signbox">
        <b>Aquí irá la seña en LSEC</b>
        <br />
        Guarda la imagen o el gif de «{label}» como <code>public{base}.gif</code>
      </div>
    )
  }
  return <img className="signimg" src={`${base}.${EXTS[i]}`} alt={`Seña de ${label}`} onError={() => setI(i + 1)} />
}

export default function SignHelp({ lesson, item, covered = false, coverText = 'Ayuda tapada' }) {
  if (covered) {
    return (
      <div className="signcover" role="status">
        <EyeOffIcon />
        <b>{coverText}</b>
      </div>
    )
  }
  const base = signBase(lesson, item.id)
  return <Media key={base} base={base} label={item.id} />
}
