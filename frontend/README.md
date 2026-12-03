# Aprende conmigo LSECU

Plataforma web para aprender la Lengua de Señas Ecuatoriana (abecedario, colores y animales), con práctica por cámara.
Este es el **frontend**. Ya está conectado al backend (carpeta `../backend`): necesita la API corriendo para iniciar sesión.
El reconocimiento de señas por cámara se conecta después, en `src/ml/recognizer.js`.

## Cómo correrlo

```bash
npm install
npm run dev
```

Abre la dirección que aparece (normalmente http://localhost:5173).

## Cuentas de prueba

| Rol | Usuario | Contraseña |
|---|---|---|
| Estudiante | sofia | 1234 |
| Familia | mama | 1234 |
| Docente | profe | 1234 |
| Administrador | admin | 1234 |

También existen `mateo` y `luna` (estudiantes) y `carlos` (docente que espera aprobación).
En la pantalla de acceso hay un botón "Usar" que llena la cuenta de prueba.
Las cuentas de prueba vienen del seed del backend (`npm run db:seed` en `backend/`) y el botón "Usar" solo aparece en desarrollo.

## Qué hace cada rol

| Rol | Pantalla | Qué puede hacer |
|---|---|---|
| Estudiante | `/estudiante` | Ver las 3 lecciones, practicar con la cámara (correcto o incorrecto), marcar lo que aprendió, ver su barra de progreso y jugar sin ayuda. Se registra su tiempo de uso. |
| Familia | `/familia` | Crear, pausar y quitar cuentas de sus hijos. Solo ve su tiempo de uso, si están en línea y la última vez que entraron (no ve qué señas aprendieron). |
| Docente | `/docente` | Ver su grupo, qué aprendió cada niño, tiempo de uso y última conexión. Su cuenta la aprueba un administrador. |
| Administrador | `/admin` | Aprobar docentes, pausar o eliminar cuentas, asignar estudiantes a docentes. |

Cada rol solo puede entrar a sus pantallas (ver `src/components/Protected.jsx`).

## Carpetas

```
src/
  assets/       logo.jpg y fondo.jpg
  components/   piezas que se repiten: barra superior, animalitos, bandera, cámara, etc.
  context/      DataContext (datos) y AuthContext (sesión)
  data/         roles, lecciones, animales y datos de prueba
  pages/        una carpeta por rol: student, family, teacher, admin
  ml/           recognizer.js: aquí se conecta el modelo de la cámara
  services/     api.js: aquí se conecta el backend
  styles/       tokens.css (colores y fuentes) y app.css
  utils/        funciones de ayuda
```

## Lección, ayuda y juego (estudiante)

**Dentro de una lección**
- Arriba hay una barra de progreso que sube en cuanto la seña queda aprendida.
- La ayuda (imagen o gif de la seña) se puede **tapar** y volver a mostrar con un botón.
- **Practicar con la cámara** muestra "¡Correcto!" o "Incorrecto" sobre la cámara.
  Si es correcto, la seña se marca como aprendida sola.

**Jugar**
- Se desbloquea al aprender 3 señas de esa lección (cambia `MIN_TO_PLAY` en `src/data/lessons.js`).
- Juega con las señas que ya aprendió, en el orden de la lección (por ejemplo empieza en la A). Si aprendió todas, juega con todas.
- La ayuda queda tapada sola durante todo el juego.
- Cada seña da 3 oportunidades (cambia `MAX_TRIES`). Si acierta, pasa a la siguiente. Si las gasta, vuelve al inicio.
- Abajo hay una barra de progreso con las señas superadas en esa vuelta.
- Funciona igual en Abecedario, Colores y Animales.

**Modo de prueba de la cámara**
Mientras el modelo no esté entrenado, bajo la cámara aparece un recuadro amarillo con los botones
"Simular correcto" y "Simular incorrecto". Sirven para probar todo el flujo.
Cuando el modelo esté listo, en `src/ml/recognizer.js` cambia `MODEL_READY` a `true`: el recuadro desaparece
y aparece el botón "Comprobar mi seña", que usa el modelo de verdad.

## Cómo se calculan los datos

- **En línea:** el estudiante tuvo actividad en los últimos 2 minutos. Mientras usa la plataforma con la pestaña visible, se anota cada 10 segundos.
- **Tiempo de uso:** suma de esos segundos desde que se creó la cuenta.
- **Promedio de señas aprendidas (docente):** señas aprendidas por todos los estudiantes del grupo sumadas, divididas entre el número de estudiantes. Ejemplo: (11 + 3 + 13) ÷ 3 = 9. El total posible es 49 señas.
- **Docente nuevo:** al registrarse queda pendiente. No puede entrar hasta que un administrador lo apruebe en Administrador > Docentes, porque el docente ve datos de niños.
- **Grupo:** un docente con sus estudiantes. En Administrador > Grupos se ve cada grupo (estudiantes, promedio, tiempo de uso, última actividad), los estudiantes sin docente, y se asigna a cada estudiante a su docente.
- Familia, docente y administrador se actualizan solos cada 15 segundos (así se ve quién está en línea).

## Dónde se conecta cada cosa

1. **Base de datos y backend:** ya conectados. `src/context/AuthContext.jsx` y `src/context/DataContext.jsx` llaman a la API por medio de `src/services/api.js`.
2. **Señas (imágenes o gifs):** guárdalos en `public/signs/` con el nombre que explica `public/signs/LEEME.txt`
   (por ejemplo `abc-a.gif`, `col-rojo.gif`, `ani-gato.gif`). Aparecen solos en la lección. Los videos todavía no están soportados.
3. **Reconocimiento por cámara:** la cámara ya enciende de verdad. Solo falta el modelo en `src/ml/recognizer.js`.
4. **Más lecciones o más señas:** se agregan en `src/data/lessons.js`.
5. **Colores y fuentes:** `src/styles/tokens.css`.

## Orden de trabajo recomendado

**Fase 1. Terminar el frontend (ahora).**
Revisa todas las pantallas con las cuentas de prueba, en computadora y en celular. Ajusta textos y colores.

**Fase 2. Definir y preparar las señas (puede empezar ya, en paralelo).**
Esta fase no depende del backend y es la que más tiempo toma.
- Lista final de señas: 27 letras + 12 colores + 10 animales = 49 señas.
- Revisar con un intérprete o con la comunidad sorda cuáles señas son estáticas (una forma de mano) y cuáles llevan movimiento.
- Grabar o conseguir las imágenes o videos de referencia y ponerlos en las lecciones.

**Fase 3. Backend y base de datos.**
- API con inicio de sesión, roles, estudiantes, grupos y progreso.
- Contraseñas guardadas con hash (nunca en texto plano), por ejemplo con bcrypt.
- Reemplazar `DataContext` y `AuthContext` por llamadas a la API.

**Fase 4. Entrenar la cámara.**
Se empieza cuando la lista de señas de la Fase 2 esté validada. Puede avanzar en paralelo con la Fase 3.
1. Recolectar datos: varias personas haciendo cada seña, con distinta luz, fondo y tamaño de mano. Como mínimo unas 200 a 500 muestras por seña.
2. Sacar los 21 puntos de la mano con MediaPipe Hands. Se entrena con esos puntos y no con las fotos completas.
3. Señas estáticas: un clasificador sencillo sobre esos puntos. Señas con movimiento: un modelo que mire una secuencia de fotogramas.
4. Exportar el modelo a TensorFlow.js, ponerlo en `public/models/` y completar `src/ml/recognizer.js`.
5. Probar con niños de 5 a 7 años reales, porque sus manos y su forma de moverse cambian los resultados.

**Fase 5. Unir cámara y progreso.**
Guardar los intentos y la precisión de cada seña para que el docente y la familia los vean.

**Fase 6. Publicar (deploy).**
- Frontend: Vercel o Netlify (ya incluye `vercel.json` y `public/_redirects` para que las rutas funcionen).
- Backend y base de datos: Render, Railway, Supabase o similar.
- Variable de entorno del frontend: `VITE_API_URL`.
- La cámara solo funciona en `localhost` o en páginas con **https**.
- Recomendado: hacer una primera publicación de prueba antes de terminar el modelo, para probar la cámara en celulares y tabletas reales.

## Privacidad (importante porque son niños)

- El video de la cámara se queda en el navegador: no se graba ni se envía.
- Si más adelante se guardan videos o imágenes de niños para entrenar el modelo, hace falta el permiso por escrito de sus familias.
- Para entrenar es mejor usar adultos y niños con autorización.
