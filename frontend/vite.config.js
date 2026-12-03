import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ mode }) => {
  // Al publicar, la dirección de la API es obligatoria: sin ella la app cargaría pero nadie podría entrar.
  if (mode === 'production') {
    const api = loadEnv(mode, process.cwd(), '').VITE_API_URL
    if (!api || !/^https:\/\//.test(api)) {
      throw new Error('Falta VITE_API_URL (debe empezar con https://). Ejemplo: VITE_API_URL=https://api.lenguajedesenas.org')
    }
  }
  return { plugins: [react()] }
})
