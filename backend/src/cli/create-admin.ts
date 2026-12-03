// Crea la primera cuenta de administrador en la base de datos real (producción).
// En Railway se ejecuta solo en cada arranque (npm run start:prod) con --optional:
//   - si no hay ADMIN_USERNAME y ADMIN_PASSWORD, no hace nada
//   - si el usuario ya existe, no hace nada (nunca cambia una contraseña existente)
// Manual: ADMIN_USERNAME=tuusuario ADMIN_PASSWORD='una-clave-larga' ADMIN_NAME='Tu nombre' node dist/cli/create-admin.js
// La contraseña se guarda con hash.
import 'dotenv/config'
import { PrismaClient } from '@prisma/client'
import * as bcrypt from 'bcryptjs'

async function main() {
  if (process.argv.includes('--optional') && !process.env.ADMIN_USERNAME && !process.env.ADMIN_PASSWORD) {
    console.log('Sin ADMIN_USERNAME/ADMIN_PASSWORD: no se crea administrador.')
    return
  }

  const username = (process.env.ADMIN_USERNAME || '').trim().toLowerCase()
  const password = process.env.ADMIN_PASSWORD || ''
  const name = (process.env.ADMIN_NAME || 'Administración').trim()

  if (!/^[\p{L}\p{N}._-]{3,30}$/u.test(username)) throw new Error('ADMIN_USERNAME debe tener de 3 a 30 caracteres (letras, números, . _ -).')
  if (password.length < 12) throw new Error('ADMIN_PASSWORD debe tener al menos 12 caracteres.')

  const prisma = new PrismaClient()
  try {
    if (await prisma.user.findUnique({ where: { username } })) {
      console.log(`El usuario "${username}" ya existe. No se hizo nada.`)
      return
    }
    await prisma.user.create({
      data: { role: 'admin', name, username, passwordHash: await bcrypt.hash(password, 12), approved: true, active: true },
    })
    console.log(`Administrador "${username}" creado.`)
  } finally {
    await prisma.$disconnect()
  }
}

main().catch((e) => {
  console.error(e.message || e)
  process.exit(1)
})
