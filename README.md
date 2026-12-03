# Aprende conmigo LSECU

Plataforma para aprender la Lengua de Señas Ecuatoriana (abecedario, colores y animales).

```
backend/    API con NestJS + Prisma (base de datos) + JWT
frontend/   Aplicación web con React + Vite
```

## Cómo correrlo

**Backend** (puerto 3000)
```bash
cd backend
npm install
cp .env.example .env      # y cambia JWT_SECRET por una cadena larga y secreta
npx prisma db push        # crea la base de datos (SQLite en desarrollo)
npm run db:seed           # cuentas de prueba (contraseña 1234)
npm run start:dev
```

**Frontend** (puerto 5173)
```bash
cd frontend
npm install
npm run dev
```

> El frontend ya usa la API: sesión, datos y progreso vienen del servidor. Hay que tener el backend corriendo
> para entrar. En desarrollo el frontend busca la API en http://localhost:3000; en producción, en `VITE_API_URL`.

## API

Todas las rutas piden `Authorization: Bearer <token>`, salvo login y registro.

| Método y ruta | Quién | Qué hace |
|---|---|---|
| `POST /auth/login` | todos | `{role, username, password}` → `{token, user}` |
| `POST /auth/register` | estudiante, familia, docente | El docente queda pendiente (`{pending: true}`) hasta que un admin lo apruebe |
| `GET /auth/me` | con sesión | Usuario de la sesión |
| `GET /users` | admin, docente, familia | Admin: todos. Docente: su grupo. Familia: sus hijos |
| `POST /users` | familia | Crea la cuenta de un niño |
| `PATCH /users/:id` | admin, familia | Admin: `approved`, `active`, `teacherId`. Familia: `active`, `password` (solo sus hijos) |
| `DELETE /users/:id` | admin, familia | Familia solo a sus hijos. Nadie elimina admins |
| `GET /progress/me` | estudiante | Sus señas, tiempo y última conexión |
| `POST /progress/me/learned` | estudiante | `{key: "abc:A"}` marca una seña aprendida |
| `DELETE /progress/me/learned/:key` | estudiante | Solo en modo de prueba (`ALLOW_MANUAL_LEARNED=true`) |
| `POST /progress/me/heartbeat` | estudiante | Enviar cada ~10 s mientras usa la app. El servidor calcula el tiempo |
| `GET /progress` | admin, docente, familia | Progreso de los estudiantes visibles. **La familia no recibe las señas** |

## Seguridad que ya aplica el backend

- Contraseñas con hash (bcrypt). Nunca se devuelven en ninguna respuesta.
- Los permisos se validan en el servidor, no solo en la interfaz.
- Pausar, eliminar o desaprobar una cuenta corta el acceso de inmediato, aunque su token siga vigente.
- Límite de intentos de login **fallidos** (los aciertos no cuentan, para que una clase entera pueda entrar a la vez): 5 por minuto por usuario y 40 por minuto por IP. Registro: 30 por minuto. General: 1200 por minuto por IP. Todos se pueden cambiar con variables (ver `backend/.env.example`).
- El administrador no puede pausar ni eliminar cuentas de administrador.
- El tiempo de uso lo calcula el servidor con la diferencia entre latidos: varias pestañas no cuentan doble.

> **Para publicar con tu dominio sigue [DEPLOY.md](DEPLOY.md)** (Railway para la API y PostgreSQL, Vercel para el frontend).

## Antes de publicar

- `JWT_SECRET` largo y aleatorio; `ALLOW_MANUAL_LEARNED=false`; `CORS_ORIGIN` con la dirección real del frontend.
- PostgreSQL: el build de producción (`npm run build:prod`) genera solo el esquema de PostgreSQL a partir del de desarrollo; las migraciones están en `backend/prisma/migrations`.
- No ejecutar `db:seed` en producción (crea cuentas con contraseña conocida).
- Servir todo por https (la cámara lo exige).
- `npm run db:reset` borra toda la base; Prisma pide confirmación explícita antes de hacerlo.

## Siguiente paso

Entrenar el reconocimiento de señas (`frontend/src/ml/recognizer.js`) y publicar. El README del frontend
(`frontend/README.md`) describe las pantallas y las fases del plan.
