import { IsBoolean, IsOptional, IsString, Length, Matches, MaxLength, MinLength, ValidateIf } from 'class-validator'
import { USERNAME_MSG, USERNAME_RE } from '../auth/auth.dto'
import { MIN_PASSWORD } from '../common/roles'

// La familia crea la cuenta de un niño o niña
export class CreateKidDto {
  @IsString() @Length(1, 60, { message: 'Escribe el nombre (máximo 60 letras).' })
  name: string

  @Matches(USERNAME_RE, { message: USERNAME_MSG })
  username: string

  @IsString() @MinLength(MIN_PASSWORD, { message: `La contraseña debe tener mínimo ${MIN_PASSWORD} caracteres.` }) @MaxLength(100)
  password: string
}

// Qué se puede cambiar depende del rol de quien lo pide (se revisa en el servicio):
//  - admin:   approved, active, teacherId
//  - familia: active, password (solo de sus hijos)
export class UpdateUserDto {
  @IsOptional() @IsBoolean()
  approved?: boolean

  @IsOptional() @IsBoolean()
  active?: boolean

  // null = sin grupo
  @IsOptional() @ValidateIf((_o, v) => v !== null) @IsString()
  teacherId?: string | null

  @IsOptional() @IsString() @MinLength(MIN_PASSWORD, { message: `La contraseña debe tener mínimo ${MIN_PASSWORD} caracteres.` }) @MaxLength(100)
  password?: string
}
