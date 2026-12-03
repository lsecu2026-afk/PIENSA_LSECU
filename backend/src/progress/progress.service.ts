import { BadRequestException, ForbiddenException, Injectable } from '@nestjs/common'
import { Prisma, User } from '@prisma/client'
import { VALID_SIGNS } from '../common/lessons'
import { PrismaService } from '../prisma/prisma.service'

// Si pasan más de estos segundos entre dos latidos, se considera que hubo una pausa y no se suma ese hueco.
const MAX_GAP_SECONDS = 25

@Injectable()
export class ProgressService {
  constructor(private prisma: PrismaService) {}

  private async shape(userId: string) {
    const [p, learned] = await Promise.all([
      this.prisma.progress.findUnique({ where: { userId } }),
      this.prisma.learned.findMany({ where: { userId }, select: { key: true } }),
    ])
    return { userId, learned: learned.map((l) => l.key), seconds: p?.seconds ?? 0, lastSeen: p?.lastSeen ?? null }
  }

  me(user: User) {
    return this.shape(user.id)
  }

  // Marca una seña como aprendida (el frontend la llama cuando la cámara dice "correcto").
  async markLearned(user: User, key: string) {
    if (!VALID_SIGNS.has(key)) throw new BadRequestException('Esa seña no existe.')
    await this.prisma.learned.upsert({
      where: { userId_key: { userId: user.id, key } },
      create: { userId: user.id, key },
      update: {},
    })
    await this.heartbeat(user)
    return this.shape(user.id)
  }

  // Quitar una seña solo existe para el modo de prueba. En producción: ALLOW_MANUAL_LEARNED=false.
  async unmarkLearned(user: User, key: string) {
    if (process.env.ALLOW_MANUAL_LEARNED !== 'true') throw new ForbiddenException('No puedes quitar señas aprendidas.')
    await this.prisma.learned.deleteMany({ where: { userId: user.id, key } })
    return this.shape(user.id)
  }

  // Latido: el frontend lo envía cada ~10 s mientras el estudiante usa la plataforma.
  // El tiempo lo calcula el servidor con la diferencia entre latidos, así que varias pestañas no cuentan doble.
  async heartbeat(user: User) {
    const now = new Date()
    const p = await this.prisma.progress.findUnique({ where: { userId: user.id } })
    const gap = p?.lastSeen ? (now.getTime() - p.lastSeen.getTime()) / 1000 : Infinity
    const add = gap <= MAX_GAP_SECONDS ? Math.round(gap) : 0
    await this.prisma.progress.upsert({
      where: { userId: user.id },
      create: { userId: user.id, seconds: 0, lastSeen: now },
      update: { seconds: { increment: add }, lastSeen: now },
    })
    return { ok: true }
  }

  // Progreso de los estudiantes que cada rol puede ver.
  //  - admin: todos (completo)   - docente: su grupo (completo)
  //  - familia: sus hijos, SOLO tiempo y última conexión (no ve qué señas aprendió)
  async list(me: User) {
    const where: Prisma.UserWhereInput =
      me.role === 'admin' ? { role: 'estudiante' } : me.role === 'docente' ? { role: 'estudiante', teacherId: me.id } : { role: 'estudiante', familyId: me.id }
    const kids = await this.prisma.user.findMany({
      where,
      select: { id: true, progress: true, learned: { select: { key: true } } },
    })
    return kids.map((k) => ({
      userId: k.id,
      seconds: k.progress?.seconds ?? 0,
      lastSeen: k.progress?.lastSeen ?? null,
      ...(me.role === 'familia' ? {} : { learned: k.learned.map((l) => l.key) }),
    }))
  }
}
