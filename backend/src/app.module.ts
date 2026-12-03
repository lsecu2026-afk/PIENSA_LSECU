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
    // Límite general: 120 peticiones por minuto por dirección (el login tiene uno más estricto)
    ThrottlerModule.forRoot([{ ttl: 60_000, limit: 120 }]),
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
