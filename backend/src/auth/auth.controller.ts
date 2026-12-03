import { Body, Controller, Get, HttpCode, Post } from '@nestjs/common'
import { Throttle } from '@nestjs/throttler'
import type { User } from '@prisma/client'
import { CurrentUser, Public } from '../common/decorators'
import { toPublic } from '../common/public-user'
import { LoginDto, RegisterDto } from './auth.dto'
import { AuthService } from './auth.service'

// Intentos por minuto y por dirección en login y registro (se puede cambiar con LOGIN_RATE_LIMIT en .env)
const AUTH_LIMIT = Number(process.env.LOGIN_RATE_LIMIT) || 10

@Controller('auth')
export class AuthController {
  constructor(private auth: AuthService) {}

  // Máximo 10 intentos por minuto desde la misma dirección (frena adivinar contraseñas)
  @Public()
  @Throttle({ default: { limit: AUTH_LIMIT, ttl: 60_000 } })
  @HttpCode(200)
  @Post('login')
  login(@Body() dto: LoginDto) {
    return this.auth.login(dto)
  }

  @Public()
  @Throttle({ default: { limit: AUTH_LIMIT, ttl: 60_000 } })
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
