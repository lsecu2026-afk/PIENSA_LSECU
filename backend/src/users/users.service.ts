import { BadRequestException, ConflictException, ForbiddenException, Injectable, NotFoundException } from '@nestjs/common'
import { Prisma, User } from '@prisma/client'
import * as bcrypt from 'bcryptjs'
import { toPublic } from '../common/public-user'
import { PrismaService } from '../prisma/prisma.service'
import { CreateKidDto, UpdateUserDto } from './users.dto'

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  // Admin: todos. Docente: sus estudiantes. Familia: sus hijos.
  async list(me: User) {
    const where: Prisma.UserWhereInput =
      me.role === 'admin' ? {} : me.role === 'docente' ? { role: 'estudiante', teacherId: me.id } : { role: 'estudiante', familyId: me.id }
    const users = await this.prisma.user.findMany({ where, orderBy: { createdAt: 'asc' } })
    return users.map(toPublic)
  }

  async createKid(me: User, dto: CreateKidDto) {
    try {
      const kid = await this.prisma.user.create({
        data: {
          role: 'estudiante',
          name: dto.name.trim(),
          username: dto.username.trim().toLowerCase(),
          passwordHash: await bcrypt.hash(dto.password, 10),
          familyId: me.id,
        },
      })
      return toPublic(kid)
    } catch (e) {
      if (e instanceof Prisma.PrismaClientKnownRequestError && e.code === 'P2002') {
        throw new ConflictException('Ese usuario ya existe. Prueba con otro.')
      }
      throw e
    }
  }

  // Busca al usuario y comprueba que quien lo pide tenga derecho a modificarlo.
  private async target(me: User, id: string) {
    const user = await this.prisma.user.findUnique({ where: { id } })
    if (!user) throw new NotFoundException('No encontramos esa cuenta.')
    if (me.role === 'admin') return user
    // La familia solo maneja a sus propios hijos
    if (me.role === 'familia' && user.role === 'estudiante' && user.familyId === me.id) return user
    throw new ForbiddenException('No tienes permiso para hacer esto.')
  }

  async update(me: User, id: string, dto: UpdateUserDto) {
    const user = await this.target(me, id)
    const data: Prisma.UserUpdateInput = {}

    if (me.role === 'admin') {
      if (dto.password !== undefined) throw new ForbiddenException('El administrador no cambia contraseñas.')
      const isOtherAdmin = user.role === 'admin' && user.id !== me.id
      // Los administradores no se pausan ni se desaprueban entre sí (evita quedarse sin acceso)
      if ((dto.active !== undefined || dto.approved !== undefined) && (user.id === me.id || isOtherAdmin)) {
        throw new ForbiddenException('No puedes cambiar el estado de una cuenta de administrador.')
      }
      if (dto.approved !== undefined) data.approved = dto.approved
      if (dto.active !== undefined) data.active = dto.active
      if (dto.teacherId !== undefined) {
        if (user.role !== 'estudiante') throw new BadRequestException('Solo los estudiantes tienen docente.')
        if (dto.teacherId !== null) {
          const t = await this.prisma.user.findUnique({ where: { id: dto.teacherId } })
          if (!t || t.role !== 'docente' || !t.approved) throw new BadRequestException('Ese docente no existe o no está aprobado.')
          data.teacher = { connect: { id: dto.teacherId } }
        } else {
          data.teacher = { disconnect: true }
        }
      }
    } else {
      // familia
      if (dto.approved !== undefined || dto.teacherId !== undefined) throw new ForbiddenException('No tienes permiso para hacer esto.')
      if (dto.active !== undefined) data.active = dto.active
      if (dto.password !== undefined) data.passwordHash = await bcrypt.hash(dto.password, 10)
    }

    const updated = await this.prisma.user.update({ where: { id }, data })
    return toPublic(updated)
  }

  async remove(me: User, id: string) {
    const user = await this.target(me, id)
    if (user.role === 'admin') throw new ForbiddenException('No puedes eliminar una cuenta de administrador.')
    // Progreso y señas se borran en cascada; los estudiantes de una familia o docente eliminado quedan sin asignar (SetNull)
    await this.prisma.user.delete({ where: { id } })
    return { ok: true }
  }
}
