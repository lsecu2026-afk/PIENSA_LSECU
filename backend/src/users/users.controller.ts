import { Body, Controller, Delete, Get, Param, Patch, Post } from '@nestjs/common'
import type { User } from '@prisma/client'
import { CurrentUser, Roles } from '../common/decorators'
import { CreateKidDto, UpdateUserDto } from './users.dto'
import { UsersService } from './users.service'

@Controller('users')
export class UsersController {
  constructor(private users: UsersService) {}

  @Roles('admin', 'docente', 'familia')
  @Get()
  list(@CurrentUser() me: User) {
    return this.users.list(me)
  }

  @Roles('familia')
  @Post()
  createKid(@CurrentUser() me: User, @Body() dto: CreateKidDto) {
    return this.users.createKid(me, dto)
  }

  @Roles('admin', 'familia')
  @Patch(':id')
  update(@CurrentUser() me: User, @Param('id') id: string, @Body() dto: UpdateUserDto) {
    return this.users.update(me, id, dto)
  }

  @Roles('admin', 'familia')
  @Delete(':id')
  remove(@CurrentUser() me: User, @Param('id') id: string) {
    return this.users.remove(me, id)
  }
}
