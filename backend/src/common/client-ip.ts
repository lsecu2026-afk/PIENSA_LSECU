// IP de quien hace la petición.
// Detrás de Railway, req.ip no sirve (cambia entre peticiones); Railway entrega la IP real en X-Real-IP.
// Esa cabecera solo es de fiar si el proxy de delante la pone él mismo, por eso solo se usa con
// TRUST_REAL_IP_HEADER=true (se activa en Railway). En otro sitio, cualquiera podría inventársela.
export function clientIp(req: Record<string, any>): string {
  if (process.env.TRUST_REAL_IP_HEADER === 'true') {
    const real = req.headers?.['x-real-ip']
    if (typeof real === 'string' && real.trim()) return real.trim()
  }
  return req.ip || 'desconocida'
}
