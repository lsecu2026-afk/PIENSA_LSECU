import { CanActivate, ExecutionContext, ForbiddenException, Injectable, UnauthorizedException } from '@nestjs/common'
import { Reflector } from '@nestjs/core'
import { JwtService } from '@nestjs/jwt'
import { PrismaService } from '../prisma/prisma.service'
import { IS_PUBLIC, ROLES_KEY } from './decorators'
import type { Role } from './roles'

// Exige un token válido en todas las rutas, salvo las marcadas con @Public().
// Consulta el usuario en la base en cada petición: si lo pausan, eliminan o desaprueban,
// pierde el acceso de inmediato aunque su token siga vigente.
@Injectable()
export class JwtAuthGuard implements CanActivate {
  constructor(
    private reflector: Reflector,
    private jwt: JwtService,
    private prisma: PrismaService,
  ) {}

  async canActivate(ctx: ExecutionContext) {
    if (this.reflector.getAllAndOverride<boolean>(IS_PUBLIC, [ctx.getHandler(), ctx.getClass()])) return true

    const req = ctx.switchToHttp().getRequest()
    const [type, token] = String(req.headers.authorization ?? '').split(' ')
    if (type !== 'Bearer' || !token) throw new UnauthorizedException('Inicia sesión para continuar.')

    let payload: { sub: string }
    try {
      payload = await this.jwt.verifyAsync(token)
    } catch {
      throw new UnauthorizedException('Tu sesión venció. Entra de nuevo.')
    }

    const user = await this.prisma.user.findUnique({ where: { id: payload.sub } })
    if (!user || !user.active || !user.approved) throw new UnauthorizedException('Esta cuenta ya no tiene acceso.')
    req.user = user
    return true
  }
}

// Si la ruta tiene @Roles(...), solo deja pasar a esos roles.
@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(ctx: ExecutionContext) {
    const roles = this.reflector.getAllAndOverride<Role[]>(ROLES_KEY, [ctx.getHandler(), ctx.getClass()])
    if (!roles) return true
    const user = ctx.switchToHttp().getRequest().user
    if (!user || !roles.includes(user.role)) throw new ForbiddenException('No tienes permiso para hacer esto.')
    return true
  }
}
