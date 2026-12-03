// Datos públicos de contacto. Para cambiar un enlace o el número, se edita solo este archivo.
// Los enlaces son directos (sin rastreadores de redes sociales).
// WhatsApp: por ahora NO se muestra. Para activarlo, pon aquí el número (código de país + número, sin + ni espacios,
// por ejemplo '593981379538'). Mientras esté vacío, el botón no aparece y el número no sale en la página.
const WHATSAPP_NUMBER = ''

export const CONTACT = {
  whatsapp: WHATSAPP_NUMBER
    ? {
        label: 'Escríbenos por WhatsApp',
        display: `+${WHATSAPP_NUMBER}`,
        href: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Hola, quiero información sobre Aprende conmigo LSECU')}`,
      }
    : null,
  email: { display: 'ls.ecu2026@gmail.com', href: 'mailto:ls.ecu2026@gmail.com' },
  socials: [
    { id: 'facebook', label: 'Facebook', href: 'https://www.facebook.com/LSECU.educativo/' },
    { id: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/lenguaje.de.seas08/' },
    { id: 'tiktok', label: 'TikTok', href: 'https://www.tiktok.com/@lsecusele' },
  ],
}
