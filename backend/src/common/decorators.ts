import { createParamDecorator, ExecutionContext, SetMetadata } from '@nestjs/common'
import type { User } from '@prisma/client'
import type { Role } from './roles'

export const IS_PUBLIC = 'isPublic'
export const Public = () => SetMetadata(IS_PUBLIC, true)

export const ROLES_KEY = 'roles'
export const Roles = (...roles: Role[]) => SetMetadata(ROLES_KEY, roles)

// Usuario que hizo la petición (lo pone JwtAuthGuard)
export const CurrentUser = createParamDecorator((_data: unknown, ctx: ExecutionContext): User => {
  return ctx.switchToHttp().getRequest().user
})
