// Los 4 roles de la plataforma y lo que puede hacer cada uno.
export const ROLE_KEYS = ['estudiante', 'familia', 'docente', 'admin']

export const ROLES = {
  estudiante: {
    key: 'estudiante',
    name: 'Estudiante',
    who: 'Aprende y practica señas',
    color: 'var(--green)',
    icon: 'star',
    light: false,
    title: '¡Hola, estudiante!',
    sub: 'Escribe tu usuario y tu contraseña.',
    canRegister: true,
    notice: 'Si eres menor de edad, pide a tu familia que te ayude a crear la cuenta.',
    home: '/estudiante',
    sees: [
      'Lecciones de abecedario, colores y animales',
      'Práctica con la cámara para probar tus señas',
      'Tus estrellas y todo lo que ya aprendiste',
    ],
  },
  familia: {
    key: 'familia',
    name: 'Familia',
    who: 'Acompaña desde casa',
    color: 'var(--pink)',
    icon: 'home',
    light: true,
    title: 'Bienvenida, familia',
    sub: 'Entra para acompañar el aprendizaje.',
    canRegister: true,
    home: '/familia',
    sees: [
      'Crear el usuario y la contraseña de cada estudiante',
      'Ver cuánto tiempo usan la plataforma, si están en línea y la última vez que entraron',
      'Dejar que practiquen en casa con su propia cuenta',
    ],
  },
  docente: {
    key: 'docente',
    name: 'Docente',
    who: 'Sigue el avance del grupo',
    color: 'var(--yellow)',
    icon: 'board',
    light: false,
    title: 'Hola, docente',
    sub: 'Entra con tu usuario de docente.',
    canRegister: true,
    notice: 'Un administrador debe aprobar tu cuenta antes de que puedas entrar.',
    home: '/docente',
    sees: [
      'Lista de estudiantes del grupo',
      'Qué aprendió cada uno: letras, colores y animales',
      'Tiempo de uso y última conexión',
    ],
  },
  admin: {
    key: 'admin',
    name: 'Administrador',
    who: 'Gestiona la plataforma',
    color: 'var(--purple)',
    icon: 'shield',
    light: true,
    title: 'Panel de administración',
    sub: 'Acceso solo con cuenta autorizada.',
    canRegister: false,
    noReg: 'Las cuentas de administrador las crea el equipo del proyecto.',
    home: '/admin',
    sees: [
      'Aprobar docentes y armar grupos',
      'Crear, pausar o borrar cuentas de cualquier rol',
      'Resumen general de la plataforma',
    ],
  },
}

// Cuentas de prueba que se muestran en la pantalla de acceso (solo para desarrollo).
export const DEMO_ACCOUNTS = {
  estudiante: { username: 'sofia', password: '1234' },
  familia: { username: 'mama', password: '1234' },
  docente: { username: 'profe', password: '1234' },
  admin: { username: 'admin', password: '1234' },
}
