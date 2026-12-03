import type { User } from '@prisma/client'

// Datos de un usuario que se pueden enviar al frontend. Nunca incluye el hash de la contraseña.
export function toPublic(u: User) {
  return {
    id: u.id,
    role: u.role,
    name: u.name,
    username: u.username,
    email: u.email,
    school: u.school,
    approved: u.approved,
    active: u.active,
    familyId: u.familyId,
    teacherId: u.teacherId,
    createdAt: u.createdAt,
  }
}
