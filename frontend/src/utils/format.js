export function formatTime(seconds = 0) {
  const m = Math.floor(seconds / 60)
  if (m < 1) return 'menos de 1 min'
  if (m < 60) return `${m} min`
  const h = Math.floor(m / 60)
  const r = m % 60
  return r ? `${h} h ${r} min` : `${h} h`
}

// "En línea" = el estudiante tuvo actividad en los últimos 2 minutos (la plataforma lo anota cada 10 segundos mientras la usa).
export function isOnline(iso, minutes = 2) {
  if (!iso) return false
  return Date.now() - new Date(iso).getTime() < minutes * 60000
}

export function timeAgo(iso) {
  if (!iso) return 'Aún no entra'
  const diff = Date.now() - new Date(iso).getTime()
  const min = Math.floor(diff / 60000)
  if (min < 2) return 'Hace un momento'
  if (min < 60) return `Hace ${min} min`
  const h = Math.floor(min / 60)
  if (h < 24) return `Hace ${h} h`
  const d = Math.floor(h / 24)
  return d === 1 ? 'Ayer' : `Hace ${d} días`
}
