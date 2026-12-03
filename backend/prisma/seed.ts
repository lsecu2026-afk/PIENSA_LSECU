// Datos de prueba (los mismos de las cuentas de ejemplo del frontend). Contraseña de todas: 1234
// Uso: npm run db:seed   |   Reiniciar todo: npm run db:reset
// NO lo uses en producción: crea cuentas con contraseña conocida.
import { PrismaClient } from '@prisma/client'
import * as bcrypt from 'bcryptjs'

const prisma = new PrismaClient()
const hoursAgo = (h: number) => new Date(Date.now() - h * 3600 * 1000)

async function main() {
  const passwordHash = await bcrypt.hash('1234', 10)
  const base = { passwordHash, approved: true, active: true }

  await prisma.user.createMany({
    data: [
      { ...base, id: 'u-admin', role: 'admin', name: 'Administración', username: 'admin' },
      { ...base, id: 'u-profe', role: 'docente', name: 'Profe Marcela', username: 'profe', email: 'marcela@escuela.edu.ec', school: 'Escuela PIENSA' },
      { ...base, id: 'u-carlos', role: 'docente', name: 'Profe Carlos', username: 'carlos', email: 'carlos@escuela.edu.ec', school: 'Unidad Educativa Sur', approved: false },
      { ...base, id: 'u-mama', role: 'familia', name: 'Ana Suárez', username: 'mama', email: 'ana@correo.com' },
    ],
  })
  await prisma.user.createMany({
    data: [
      { ...base, id: 'u-sofia', role: 'estudiante', name: 'Sofía', username: 'sofia', familyId: 'u-mama', teacherId: 'u-profe' },
      { ...base, id: 'u-mateo', role: 'estudiante', name: 'Mateo', username: 'mateo', familyId: 'u-mama', teacherId: 'u-profe' },
      { ...base, id: 'u-luna', role: 'estudiante', name: 'Luna', username: 'luna', teacherId: 'u-profe' },
    ],
  })

  const progress: Record<string, { learned: string[]; seconds: number; hours: number }> = {
    'u-sofia': { learned: ['abc:A', 'abc:B', 'abc:C', 'abc:D', 'abc:E', 'col:Rojo', 'col:Azul', 'col:Verde', 'ani:Gato', 'ani:Perro', 'ani:Vaca'], seconds: 1560, hours: 2 },
    'u-mateo': { learned: ['abc:A', 'abc:B', 'col:Amarillo'], seconds: 640, hours: 30 },
    'u-luna': { learned: ['abc:A', 'abc:B', 'abc:C', 'abc:D', 'abc:E', 'abc:F', 'abc:G', 'col:Verde', 'col:Rosado', 'col:Morado', 'ani:Vaca', 'ani:León', 'ani:Pez'], seconds: 2700, hours: 5 },
  }
  for (const [userId, p] of Object.entries(progress)) {
    await prisma.progress.create({ data: { userId, seconds: p.seconds, lastSeen: hoursAgo(p.hours) } })
    await prisma.learned.createMany({ data: p.learned.map((key) => ({ userId, key })) })
  }
  console.log('Datos de prueba creados.')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(() => prisma.$disconnect())
