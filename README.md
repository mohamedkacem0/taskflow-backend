# TaskFlow - Backend

API REST para gestionar proyectos y tareas, con autenticación JWT. Cada usuario solo puede ver y modificar sus propios datos.

Portfolio: https://mohamed-hadj-kacem.vercel.app

## Demo en vivo
- Frontend: https://taskmanager-frontend-pearl.vercel.app
- API: https://taskmanager-backend-0v26.onrender.com

La API está en el plan gratuito de Render y se duerme cuando no se usa. La primera petición puede tardar uno o dos minutos.

Código del frontend: https://github.com/mohamedkacem0/taskflow-frontend

## Tecnologías
- Node.js + Express
- PostgreSQL + Sequelize
- JWT + bcrypt para autenticación
- API desplegada en Render y base de datos en Neon

## Funcionalidades
- Registro e inicio de sesión (el token dura 7 días)
- Crear, listar y borrar proyectos
- Crear, listar, actualizar y borrar tareas, con filtro por estado y proyecto
- Rutas protegidas con un middleware de autenticación JWT
- Al borrar un proyecto, sus tareas no se borran: se quedan sin proyecto

## Endpoints

| Método | Ruta | Descripción | Auth |
|--------|------|-------------|------|
| GET | / | Comprobar que la API funciona | No |
| POST | /api/auth/register | Registrar usuario | No |
| POST | /api/auth/login | Iniciar sesión y recibir el token | No |
| GET | /api/perfil | Datos del usuario del token | Sí |
| GET | /api/projects | Listar proyectos | Sí |
| POST | /api/projects | Crear proyecto | Sí |
| DELETE | /api/projects/:id | Borrar proyecto | Sí |
| GET | /api/tasks | Listar tareas (filtros: `status`, `projectId`) | Sí |
| POST | /api/tasks | Crear tarea | Sí |
| PUT | /api/tasks/:id | Actualizar tarea | Sí |
| DELETE | /api/tasks/:id | Borrar tarea | Sí |

Las rutas con auth necesitan la cabecera `Authorization: Bearer <token>`. El estado de una tarea puede ser `pending` o `completed`.

Los errores se devuelven así: `{ "error": "mensaje" }`

| Código | Cuándo |
|--------|--------|
| 400 | Faltan datos, no son válidos o el login es incorrecto |
| 401 | Falta el token, no es válido o ha caducado |
| 404 | El proyecto o la tarea no existe, o es de otro usuario |

## Instalación local

Necesitas Node.js 18 o superior y PostgreSQL.

```bash
git clone https://github.com/mohamedkacem0/taskflow-backend.git
cd taskflow-backend
npm install
```

Crea una base de datos vacía llamada `taskflow`:

```bash
createdb -h localhost -U postgres taskflow
```

Crea un archivo `.env`:

```
PORT=4000
DB_NAME=taskflow
DB_USER=postgres
DB_PASSWORD=postgres
DB_HOST=localhost
JWT_SECRET=pon_aqui_una_clave_larga_y_aleatoria
```

Arranca el servidor. Las tablas se crean solas la primera vez:

```bash
node src/app.js
```

La API queda en http://localhost:4000.

## Producción

En producción se usa `DATABASE_URL` (la dirección completa de la base de datos, con SSL) en lugar de las variables `DB_*`. También hace falta `JWT_SECRET`, con un valor secreto distinto al del ejemplo.

## Estructura

```
src/
  app.js          Arranque del servidor y rutas principales
  config/         Conexión con PostgreSQL
  models/         Tablas: usuarios, proyectos y tareas
  routes/         Rutas de la API
  controllers/    Lógica de cada ruta
  middlewares/    Comprobación del token JWT
```
