// Conexión con el backend (NestJS). Dirección de la API:
//  - en desarrollo: http://localhost:3000 (el backend de la carpeta backend/)
//  - en producción: la variable VITE_API_URL, por ejemplo  VITE_API_URL=https://tu-api.com
const API_URL = import.meta.env.VITE_API_URL || (import.meta.env.DEV ? 'http://localhost:3000' : '')

const TOKEN_KEY = 'piensa-lsecu-token'

export function getToken() {
  try {
    return localStorage.getItem(TOKEN_KEY)
  } catch {
    return null
  }
}

export function setToken(token) {
  try {
    if (token) localStorage.setItem(TOKEN_KEY, token)
    else localStorage.removeItem(TOKEN_KEY)
  } catch {
    /* sin almacenamiento disponible */
  }
}

// AuthContext registra aquí qué hacer cuando el servidor dice "sesión inválida" (venció, o la cuenta se pausó o eliminó).
let onUnauthorized = () => {}
export function setUnauthorizedHandler(fn) {
  onUnauthorized = fn
}

export async function request(path, { method = 'GET', body } = {}) {
  const token = getToken()
  let res
  try {
    res = await fetch(`${API_URL}${path}`, {
      method,
      headers: {
        ...(body ? { 'Content-Type': 'application/json' } : {}),
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: body ? JSON.stringify(body) : undefined,
    })
  } catch {
    throw new Error('No pudimos conectar con el servidor. Revisa tu internet e inténtalo de nuevo.')
  }

  const data = await res.json().catch(() => null)

  if (!res.ok) {
    // Con una sesión activa, un 401 significa que ya no vale. En login/registro es solo "contraseña incorrecta".
    if (res.status === 401 && token && !path.startsWith('/auth/login')) onUnauthorized()
    if (res.status === 429) throw new Error('Demasiados intentos. Espera un minuto e inténtalo de nuevo.')
    throw new Error((data && typeof data.message === 'string' && data.message) || 'Algo salió mal. Intenta de nuevo.')
  }
  return data
}
