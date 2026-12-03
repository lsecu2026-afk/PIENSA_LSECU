import { Module } from '@nestjs/common'
import { APP_GUARD } from '@nestjs/core'
import { ThrottlerModule } from '@nestjs/throttler'
import { AuthModule } from './auth/auth.module'
import { JwtAuthGuard, RolesGuard } from './common/guards'
import { ProxyThrottlerGuard } from './common/proxy-throttler.guard'
import { HealthController } from './health/health.controller'
import { PrismaModule } from './prisma/prisma.module'
import { ProgressModule } from './progress/progress.module'
import { UsersModule } from './users/users.module'

@Module({
  imports: [
    // Límite general por IP: red de seguridad contra abusos. Es alto porque una escuela entera comparte IP y cada
    // estudiante envía un latido cada 10 s (25 niños = 150 peticiones por minuto solo de latidos).
    // Se cambia con GLOBAL_RATE_LIMIT. El login y el registro tienen sus propios límites, más estrictos.
    ThrottlerModule.forRoot([{ ttl: 60_000, limit: Number(process.env.GLOBAL_RATE_LIMIT) || 1200 }]),
    PrismaModule,
    AuthModule,
    UsersModule,
    ProgressModule,
  ],
  controllers: [HealthController],
  providers: [
    // El orden importa: primero el límite, luego el token, luego el rol
    { provide: APP_GUARD, useClass: ProxyThrottlerGuard },
    { provide: APP_GUARD, useClass: JwtAuthGuard },
    { provide: APP_GUARD, useClass: RolesGuard },
  ],
})
export class AppModule {}
