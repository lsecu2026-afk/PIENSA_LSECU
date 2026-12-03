import 'dotenv/config'
import { BadRequestException, ValidationPipe } from '@nestjs/common'
import { NestFactory } from '@nestjs/core'
import type { NestExpressApplication } from '@nestjs/platform-express'
import helmet from 'helmet'
import { ValidationError } from 'class-validator'
import { AppModule } from './app.module'

async function bootstrap() {
  if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32) {
    throw new Error('Falta JWT_SECRET en .env (mínimo 32 caracteres). Copia .env.example como .env.')
  }

  const isProd = process.env.NODE_ENV === 'production'
  if (isProd && !process.env.CORS_ORIGIN) throw new Error('Falta CORS_ORIGIN: pon la dirección del frontend, por ejemplo https://www.lenguajedesenas.org')
  if (isProd && process.env.ALLOW_MANUAL_LEARNED === 'true') {
    console.warn('AVISO: ALLOW_MANUAL_LEARNED=true en producción. Los niños podrían quitarse señas aprendidas. Ponlo en false.')
  }

  const app = await NestFactory.create<NestExpressApplication>(AppModule)

  // Detrás del proxy de Railway, sin esto todas las personas parecerían tener la misma IP
  // y compartirían el límite de intentos de login. 1 = confiar en un proxy.
  app.set('trust proxy', Number(process.env.TRUST_PROXY ?? (isProd ? 1 : 0)))
  app.use(helmet())
  app.enableShutdownHooks()

  app.enableCors({
    origin: (process.env.CORS_ORIGIN || 'http://localhost:5173').split(',').map((s) => s.trim()),
  })

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // ignora campos que no están en el DTO
      transform: true,
      // El frontend muestra un solo mensaje de texto: se envía el primero
      exceptionFactory: (errors: ValidationError[]) => {
        const first = errors[0]?.constraints ? Object.values(errors[0].constraints)[0] : 'Revisa los datos e inténtalo de nuevo.'
        return new BadRequestException(first)
      },
    }),
  )

  const port = Number(process.env.PORT) || 3000
  await app.listen(port, '0.0.0.0')
  console.log(`API lista en http://localhost:${port}`)
}
bootstrap()
