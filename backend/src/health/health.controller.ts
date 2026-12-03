import { Controller, Get, ServiceUnavailableException } from '@nestjs/common'
import { SkipThrottle } from '@nestjs/throttler'
import { Public } from '../common/decorators'
import { PrismaService } from '../prisma/prisma.service'

// Railway lo consulta para saber si la API está viva (y para reiniciarla si no responde).
@Controller('health')
export class HealthController {
  constructor(private prisma: PrismaService) {}

  @Public()
  @SkipThrottle()
  @Get()
  async check() {
    try {
      await this.prisma.$queryRaw`SELECT 1`
      return { status: 'ok' }
    } catch {
      throw new ServiceUnavailableException('Base de datos no disponible.')
    }
  }
}
