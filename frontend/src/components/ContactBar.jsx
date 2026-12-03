
import { CONTACT } from '../data/contact'

const stroke = { fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' }

function SocialIcon({ id }) {
  if (id === 'facebook')
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M14 8h3V4h-3a4 4 0 0 0-4 4v2H7v4h3v8h4v-8h3l1-4h-4V8z" />
      </svg>
    )
  if (id === 'instagram')
    return (
      <svg viewBox="0 0 24 24" {...stroke} aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
      </svg>
    )
  if (id === 'tiktok')
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M16 3c.3 2.4 1.8 4 4 4.2v3.2c-1.5 0-2.9-.5-4-1.3V15a6 6 0 1 1-6-6c.3 0 .7 0 1 .1v3.3a2.8 2.8 0 1 0 1.8 2.6V3H16z" />
      </svg>
    )
  if (id === 'whatsapp')
    return (
      <svg viewBox="0 0 24 24" {...stroke} aria-hidden="true">
        <path d="M3 21l1.6-4.7A8.5 8.5 0 1 1 8 19.5L3 21z" />
        <path d="M9 8.5c0 3.5 3 6.5 6.5 6.5l1-1.5-2-1-1 .8c-1-.4-2-1.4-2.4-2.4l.8-1-1-2L9 8.5z" />
      </svg>
    )
  return (
    <svg viewBox="0 0 24 24" {...stroke} aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="3" />
      <path d="M4 7l8 6 8-6" />
    </svg>
  )
}

// Enlaces externos: se abren en pestaña nueva sin dar control de esta página a la otra (noopener).
const ext = { target: '_blank', rel: 'noopener noreferrer' }

export default function ContactBar() {
  const { whatsapp, email, socials } = CONTACT
  return (
    <footer className="contact" aria-label="Contacto y redes sociales">
      <p className="contact-title">{whatsapp ? '¡Visítanos y escríbenos!' : '¡Visítanos en nuestras redes!'}</p>
      <div className="contact-row">
        {whatsapp && (
          <a className="wa" href={whatsapp.href} {...ext}>
            <SocialIcon id="whatsapp" />
            <span>
              {whatsapp.label}
              <small>{whatsapp.display}</small>
            </span>
          </a>
        )}
        <div className="socials">
          {socials.map((s) => (
            <a key={s.id} className={`soc ${s.id}`} href={s.href} aria-label={`${s.label} (se abre en otra pestaña)`} title={s.label} {...ext}>
              <SocialIcon id={s.id} />
            </a>
          ))}
          <a className="soc mail" href={email.href} aria-label={`Correo: ${email.display}`} title={email.display}>
            <SocialIcon id="mail" />
          </a>
        </div>
      </div>
    </footer>
  )
}
