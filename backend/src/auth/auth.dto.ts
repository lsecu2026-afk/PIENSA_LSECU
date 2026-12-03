import { IsEmail, IsIn, IsOptional, IsString, Length, Matches, MaxLength, MinLength } from 'class-validator'
import { MIN_PASSWORD, ROLES, SELF_REGISTER_ROLES } from '../common/roles'

export const USERNAME_RE = /^[\p{L}\p{N}._-]{3,30}$/u
export const USERNAME_MSG = 'El usuario debe tener de 3 a 30 caracteres: letras, números, punto, guion o guion bajo.'

export class LoginDto {
  @IsIn([...ROLES], { message: 'Rol no válido.' })
  role: string

  @IsString({ message: 'Escribe tu usuario.' })
  @MaxLength(60)
  username: string

  @IsString({ message: 'Escribe tu contraseña.' })
  @MaxLength(100)
  password: string
}

export class RegisterDto {
  @IsIn([...SELF_REGISTER_ROLES], { message: 'No puedes crear una cuenta con ese rol.' })
  role: string

  @IsString() @Length(1, 60, { message: 'Escribe tu nombre (máximo 60 letras).' })
  name: string

  @Matches(USERNAME_RE, { message: USERNAME_MSG })
  username: string

  @IsString() @MinLength(MIN_PASSWORD, { message: `La contraseña debe tener mínimo ${MIN_PASSWORD} caracteres.` }) @MaxLength(100)
  password: string

  // Obligatorio para familia y docente (se revisa en el servicio)
  @IsOptional() @IsEmail({}, { message: 'Escribe un correo válido.' }) @MaxLength(120)
  email?: string

  @IsOptional() @IsString() @MaxLength(120)
  school?: string
}
