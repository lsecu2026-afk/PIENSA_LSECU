import { Injectable } from '@nestjs/common'
import { ThrottlerGuard } from '@nestjs/throttler'
import { clientIp } from './client-ip'

// Límite de peticiones por persona (ver client-ip.ts para saber cómo se identifica a la persona).
@Injectable()
export class ProxyThrottlerGuard extends ThrottlerGuard {
  protected async getTracker(req: Record<string, any>): Promise<string> {
    return clientIp(req)
  }
}
