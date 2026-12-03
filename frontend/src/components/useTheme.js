import { useEffect, useState } from 'react'

const KEY = 'piensa-lsecu-theme'

// Modo claro / oscuro. Recuerda la elección en el navegador.
export function useTheme() {
  const [dark, setDark] = useState(() => {
    try {
      const t = localStorage.getItem(KEY)
      if (t) return t === 'dark'
    } catch {
      /* sin almacenamiento disponible */
    }
    return window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)').matches : false
  })

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light')
    try {
      localStorage.setItem(KEY, dark ? 'dark' : 'light')
    } catch {
      /* sin almacenamiento disponible */
    }
  }, [dark])

  return { dark, toggle: () => setDark((d) => !d) }
}
