import { IsString, MaxLength } from 'class-validator'

export class SignKeyDto {
  // Por ejemplo "abc:A", "col:Rojo", "ani:Gato" (se valida contra la lista de señas en el servicio)
  @IsString() @MaxLength(40)
  key: string
}
