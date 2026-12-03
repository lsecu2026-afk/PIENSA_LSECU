import { Body, Controller, Delete, Get, HttpCode, Param, Post } from '@nestjs/common'
import type { User } from '@prisma/client'
import { CurrentUser, Roles } from '../common/decorators'
import { SignKeyDto } from './progress.dto'
import { ProgressService } from './progress.service'

@Controller('progress')
export class ProgressController {
  constructor(private progress: ProgressService) {}

  // --- Estudiante: su propio progreso ---
  @Roles('estudiante')
  @Get('me')
  me(@CurrentUser() user: User) {
    return this.progress.me(user)
  }

  @Roles('estudiante')
  @HttpCode(200)
  @Post('me/learned')
  markLearned(@CurrentUser() user: User, @Body() dto: SignKeyDto) {
    return this.progress.markLearned(user, dto.key)
  }

  @Roles('estudiante')
  @Delete('me/learned/:key')
  unmarkLearned(@CurrentUser() user: User, @Param('key') key: string) {
    return this.progress.unmarkLearned(user, key)
  }

  @Roles('estudiante')
  @HttpCode(200)
  @Post('me/heartbeat')
  heartbeat(@CurrentUser() user: User) {
    return this.progress.heartbeat(user)
  }

  // --- Admin, docente y familia: progreso de los estudiantes que les corresponden ---
  @Roles('admin', 'docente', 'familia')
  @Get()
  list(@CurrentUser() me: User) {
    return this.progress.list(me)
  }
}
