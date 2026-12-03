import { BadRequestException, ConflictException, Injectable, UnauthorizedException } from '@nestjs/common'
import { JwtService } from '@nestjs/jwt'
import { Prisma } from '@prisma/client'
import * as bcrypt from 'bcryptjs'
import { toPublic } from '../common/public-user'
import { PrismaService } from '../prisma/prisma.service'
import { LoginDto, RegisterDto } from './auth.dto'
import { LoginAttemptsService } from './login-attempts.service'

// Hash falso para gastar el mismo tiempo cuando el usuario no existe (evita adivinar usuarios por la demora)
const DUMMY_HASH = bcrypt.hashSync('no-existe', 10)

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwt: JwtService,
    private attempts: LoginAttemptsService,
  ) {}

  private token(userId: string) {
    return this.jwt.signAsync({ sub: userId })
  }

  async login(dto: LoginDto, ip: string) {
    this.attempts.assertAllowed(ip, dto.username)
    const user = await this.prisma.user.findUnique({ where: { username: dto.username.trim().toLowerCase() } })
    const okPass = await bcrypt.compare(dto.password, user?.passwordHash ?? DUMMY_HASH)
    if (!user || user.role !== dto.role || !okPass) {
      this.attempts.recordFailure(ip, dto.username) // solo cuentan los fallos de usuario o contraseña
      throw new UnauthorizedException('Usuario o contraseña incorrectos.')
    }
    this.attempts.clear(ip, dto.username)
    // Estos avisos solo se dan cuando la contraseña ya es correcta
    if (!user.approved) throw new UnauthorizedException('Tu cuenta aún espera la aprobación de un administrador.')
    if (!user.active) throw new UnauthorizedException('Esta cuenta está en pausa. Habla con tu familia o docente.')
    return { token: await this.token(user.id), user: toPublic(user) }
  }

  async register(dto: RegisterDto) {
    if ((dto.role === 'familia' || dto.role === 'docente') && !dto.email) throw new BadRequestException('Escribe un correo válido.')
    try {
      const user = await this.prisma.user.create({
        data: {
          role: dto.role,
          name: dto.name.trim(),
          username: dto.username.trim().toLowerCase(),
          passwordHash: await bcrypt.hash(dto.password, 10),
          email: dto.email?.trim(),
          school: dto.role === 'docente' ? dto.school?.trim() : undefined,
          approved: dto.role !== 'docente', // el docente ve datos de niños: lo aprueba un administrador
        },
      })
      // El docente queda pendiente: no recibe sesión hasta que lo aprueben
      if (!user.approved) return { pending: true }
      return { token: await this.token(user.id), user: toPublic(user) }
    } catch (e) {
      if (e instanceof Prisma.PrismaClientKnownRequestError && e.code === 'P2002') {
        throw new ConflictException('Ese usuario ya existe. Prueba con otro.')
      }
      throw e
    }
  }
}
