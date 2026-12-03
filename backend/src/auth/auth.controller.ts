import { Body, Controller, Get, HttpCode, Post, Req } from '@nestjs/common'
import { Throttle } from '@nestjs/throttler'
import type { User } from '@prisma/client'
import { clientIp } from '../common/client-ip'
import { CurrentUser, Public } from '../common/decorators'
import { toPublic } from '../common/public-user'
import { LoginDto, RegisterDto } from './auth.dto'
import { AuthService } from './auth.service'

// Registros por minuto y por persona (cuenta todos, porque cada uno crea una cuenta). Se cambia con REGISTER_RATE_LIMIT.
// Es holgado a propósito: una clase entera puede registrarse a la vez desde la misma IP.
const REGISTER_LIMIT = Number(process.env.REGISTER_RATE_LIMIT) || 30

@Controller('auth')
export class AuthController {
  constructor(private auth: AuthService) {}

  // El login no usa el límite por peticiones: cuenta solo los intentos FALLIDOS (ver login-attempts.service.ts),
  // así una clase que entra a la vez no se bloquea, pero adivinar contraseñas sí.
  @Public()
  @HttpCode(200)
  @Post('login')
  login(@Body() dto: LoginDto, @Req() req: Record<string, any>) {
    return this.auth.login(dto, clientIp(req))
  }

  @Public()
  @Throttle({ default: { limit: REGISTER_LIMIT, ttl: 60_000 } })
  @Post('register')
  register(@Body() dto: RegisterDto) {
    return this.auth.register(dto)
  }

  // Devuelve al usuario de la sesión actual (el frontend lo usa al recargar la página)
  @Get('me')
  me(@CurrentUser() user: User) {
    return toPublic(user)
  }
}
