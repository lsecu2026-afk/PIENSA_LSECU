import { Injectable } from '@nestjs/common'
import { ThrottlerGuard } from '@nestjs/throttler'

// Límite de peticiones por persona.
//
// Detrás de Railway, `req.ip` no sirve para identificar a la persona: pasa por varios proxies y la dirección
// que llega cambia de una petición a otra, así que nadie llegaba nunca al límite. Railway entrega la IP real
// del cliente en la cabecera X-Real-IP.
//
// Esa cabecera solo es de fiar si el proxy de delante la pone él mismo. Por eso solo se usa cuando
// TRUST_REAL_IP_HEADER=true (se activa en Railway). En cualquier otro alojamiento o en tu PC, queda
// desactivada y se usa req.ip, porque ahí cualquiera podría inventarse esa cabecera para saltarse el límite.
@Injectable()
export class ProxyThrottlerGuard extends ThrottlerGuard {
  protected async getTracker(req: Record<string, any>): Promise<string> {
    if (process.env.TRUST_REAL_IP_HEADER === 'true') {
      const real = req.headers?.['x-real-ip']
      if (typeof real === 'string' && real.trim()) return real.trim()
    }
    return req.ip
  }
}
