# Guía de despliegue

Dominio: **lenguajedesenas.org**. El frontend va en `www.lenguajedesenas.org` y la API en `api.lenguajedesenas.org`.

```
www.lenguajedesenas.org    ->  Vercel   (frontend, carpeta frontend/)
api.lenguajedesenas.org    ->  Railway  (API NestJS, carpeta backend/)
                               Railway  (base de datos PostgreSQL)
lenguajedesenas.org        ->  redirige a www.lenguajedesenas.org (lo hace Vercel)
```

El orden importa: primero la API, luego el frontend, y al final se ajusta CORS.

## 0. Antes de empezar

- [ ] Cuenta en [GitHub](https://github.com), [Railway](https://railway.com) y [Vercel](https://vercel.com).
- [ ] Acceso al panel DNS de tu dominio (donde lo compraste).
- [ ] Una contraseña de administrador **larga** (mínimo 12 caracteres) que no uses en otro sitio.
- [ ] Revisa los precios vigentes: Railway cobra por uso (el plan de entrada ronda unos pocos dólares al mes) y el plan gratuito
      de Vercel está pensado para uso no comercial. Si la plataforma es de una institución o se cobra por ella, mira el plan Pro.

## 1. Subir el código a GitHub

Desde la raíz del proyecto (la carpeta que contiene `backend/` y `frontend/`):

```bash
git init
git add .
git status        # revisa que NO aparezcan .env ni archivos .db ni node_modules
git commit -m "Primera versión"
```

Crea un repositorio **privado** en GitHub y sigue las instrucciones que te da para hacer `git push`.
El `.gitignore` ya excluye `.env`, `*.db`, `node_modules` y `dist`.

> Si en `git status` aparece un archivo `.env`, **detente** y no lo subas: contiene secretos.

## 2. API y base de datos en Railway

1. En Railway: **New Project → Deploy from GitHub repo** y elige el repositorio.
2. Abre el servicio creado → **Settings → Root Directory** → escribe `backend`.
   (Railway lee `backend/railway.json`: ya trae el comando de build, el de arranque y el chequeo `/health`.)
3. En el mismo proyecto: **New → Database → Add PostgreSQL**.
4. En el servicio de la API → **Variables** → agrega:

| Variable | Valor |
|---|---|
| `NODE_ENV` | `production` |
| `DATABASE_URL` | `${{Postgres.DATABASE_URL}}` (Railway la completa con tu base; el nombre `Postgres` es el del servicio de base de datos) |
| `JWT_SECRET` | una cadena aleatoria larga. Genérala con: `node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"` |
| `JWT_EXPIRES_IN` | `7d` |
| `CORS_ORIGIN` | `https://www.lenguajedesenas.org` (solo esa; es el único origen desde el que se usa la app) |
| `ALLOW_MANUAL_LEARNED` | `false` |
| `TRUST_REAL_IP_HEADER` | `true` (solo en Railway: cuenta los intentos por la IP real de cada persona, que Railway entrega en `X-Real-IP`. Sin esto el límite de intentos no funciona detrás de su proxy) |
| `ADMIN_USERNAME` | el usuario de tu cuenta de administrador (por ejemplo `admin.tunombre`) |
| `ADMIN_PASSWORD` | la contraseña larga de administrador (mínimo 12 caracteres) |
| `ADMIN_NAME` | tu nombre, tal como quieres verlo |

   No definas `PORT`: Railway lo pone solo.

5. Railway despliega solo. En cada arranque la API: **(a)** aplica las migraciones de la base, **(b)** crea el administrador si
   no existe, **(c)** inicia. Revisa **Deployments → View logs**: debe terminar con `API lista en http://localhost:...`.
6. **Quita `ADMIN_PASSWORD`** de las variables cuando ya hayas entrado una vez (no cambia contraseñas existentes, pero no
   conviene dejarla guardada ahí).

### Dominio de la API

1. Servicio de la API → **Settings → Networking → Custom Domain** → `api.lenguajedesenas.org`.
2. Railway te muestra un registro **CNAME** (y a veces un TXT de verificación). Créalos en el DNS de tu dominio:
   `api` → el valor que te indique Railway.
3. Espera a que Railway marque el dominio como válido (minutos, a veces más). El HTTPS se configura solo.
4. Comprueba: abre `https://api.lenguajedesenas.org/health` → debe responder `{"status":"ok"}`.

## 3. Frontend en Vercel

1. En Vercel: **Add New → Project** → importa el mismo repositorio.
2. **Root Directory**: `frontend`. Framework: Vite (se detecta solo).
3. **Environment Variables**: `VITE_API_URL` = `https://api.lenguajedesenas.org` (con `https://` y sin `/` al final).
   Si falta o no empieza con `https://`, el build **falla a propósito** para que no publiques una app que nadie puede usar.
4. **Deploy**.
5. **Settings → Domains** → agrega `www.lenguajedesenas.org` (será el dominio principal) y también `lenguajedesenas.org`,
   configurado como **redirección a `www.lenguajedesenas.org`**. Así quien escriba la dirección sin `www` llega igual,
   y la app solo se usa desde una dirección (que es la que permite CORS). Vercel te muestra los registros DNS exactos
   que debes crear en tu proveedor (usa esos valores, cambian con el tiempo). Vercel configura el HTTPS.

## 4. Revisión final

- [ ] `https://api.lenguajedesenas.org/health` → `{"status":"ok"}`
- [ ] `https://www.lenguajedesenas.org` carga y puedes entrar con tu administrador.
- [ ] `https://lenguajedesenas.org` (sin www) te redirige a `https://www.lenguajedesenas.org`.
- [ ] La cámara pide permiso (solo funciona con https; ya lo es).
- [ ] Crea una familia de prueba → crea un niño → entra como ese niño → marca avance desde la cámara.
- [ ] Registra un docente de prueba → apruébalo desde el panel de administración → asígnale un estudiante.
- [ ] En el navegador (F12 → Network) no debe haber errores rojos de CORS. Si los hay, `CORS_ORIGIN` no coincide
      exactamente con la dirección de tu frontend (revisa `https`, `www` y que no termine en `/`).
- [ ] **Borra las cuentas de prueba** si alguna vez cargaste el seed. En producción **nunca** ejecutes `db:seed`.

## 5. Actualizar la aplicación después

- Cada `git push` a la rama principal redespliega Railway y Vercel automáticamente.
- **Si cambias la base de datos** (`backend/prisma/schema.prisma`): hay que crear una migración nueva. Prisma necesita una
  base PostgreSQL de desarrollo para generarla (puede ser una base de pruebas en Railway):
  ```bash
  cd backend
  node scripts/make-pg-schema.js
  DATABASE_URL="postgresql://...base-de-pruebas..." npx prisma migrate dev --schema prisma/schema.postgres.prisma --name describe_el_cambio
  ```
  Sube a git la carpeta `backend/prisma/migrations/` resultante. En producción se aplica sola al arrancar.
- Nunca edites a mano una migración que ya se aplicó en producción.

## 6. Copias de seguridad (importante: hay datos de niños)

- Activa las copias automáticas de la base de datos en Railway (revisa en tu plan si están incluidas).
- Además, saca una copia tuya de vez en cuando: `pg_dump` con la **Public URL** de la base (Postgres → Connect).
- Prueba restaurar al menos una vez. Una copia que nunca se probó no es una copia.

## 7. Privacidad y datos de menores

La plataforma guarda nombres y progreso de niños de 5 a 7 años. Antes de abrirla al público:

- Necesitas el consentimiento de las familias y un aviso de privacidad (qué datos se guardan, para qué, quién los ve y cómo
  pedir que se borren). La app todavía **no tiene esa pantalla**.
- En Ecuador aplica la Ley Orgánica de Protección de Datos Personales. Conviene que alguien con conocimiento legal revise
  el aviso y el proceso de consentimiento.
- El video de la cámara se queda en el navegador: no se envía ni se guarda.

## 8. Limitaciones conocidas

- La sesión se guarda en `localStorage`. Es práctico, pero si algún día hubiera un fallo de seguridad en la página
  (XSS), un atacante podría leer el token. Mantén las dependencias al día.
- No hay recuperación de contraseña por correo: la familia cambia la de sus hijos, y el administrador no cambia contraseñas.
  Una familia o docente que olvide la suya no tiene cómo recuperarla todavía.
- No hay política de contenido (CSP). Se envían las demás cabeceras de seguridad (HSTS, nosniff, etc.).
- **El reconocimiento de señas por cámara sigue sin modelo** (`frontend/src/ml/recognizer.js`, `MODEL_READY = false`).
  Mientras no exista, la app muestra el botón "Ya aprendí esta seña" y los botones "Simular correcto/incorrecto", y **el servidor
  acepta esas marcas sin poder verificarlas**. Es decir: un niño puede marcar todas las señas como aprendidas sin saberlas, y el
  progreso que ven docentes y familias no sería real. `ALLOW_MANUAL_LEARNED=false` solo impide *quitar* señas.
  Hasta que el modelo esté entrenado, usa la plataforma solo como demostración o con un grupo piloto que lo sepa.
