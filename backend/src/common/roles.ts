export const ROLES = ['estudiante', 'familia', 'docente', 'admin'] as const
export type Role = (typeof ROLES)[number]

// Roles que pueden crear su propia cuenta desde la pantalla de acceso. El admin nunca.
export const SELF_REGISTER_ROLES = ['estudiante', 'familia', 'docente'] as const

export const MIN_PASSWORD = 4
