# TaskFlow - Backend

API REST para gestión de tareas y proyectos, con autenticación JWT.

##  Demo en vivo
- Frontend: https://taskmanager-frontend-pearl.vercel.app
- API: https://taskmanager-backend-0v26.onrender.com

##  Tecnologías
- Node.js + Express
- PostgreSQL + Sequelize
- JWT + bcrypt para autenticación
- Desplegado en Render

##  Funcionalidades
- Registro e inicio de sesión de usuarios
- CRUD de proyectos
- CRUD de tareas (con filtro por estado y proyecto)
- Rutas protegidas mediante middleware de autenticación JWT
- Relaciones entre usuarios, proyectos y tareas

## Endpoints principales

| Método | Ruta | Descripción | Auth |
|--------|------|-------------|------|
| POST | /api/auth/register | Registrar usuario | No |
| POST | /api/auth/login | Iniciar sesión | No |
| GET | /api/projects | Listar proyectos | Sí |
| POST | /api/projects | Crear proyecto | Sí |
| DELETE | /api/projects/:id | Borrar proyecto | Sí |
| GET | /api/tasks | Listar tareas (filtros: status, projectId) | Sí |
| POST | /api/tasks | Crear tarea | Sí |
| PUT | /api/tasks/:id | Actualizar tarea | Sí |
| DELETE | /api/tasks/:id | Borrar tarea | Sí |

## Instalación local

bash
git clone https://github.com/mohamedkacem0/taskflow-backend.git
cd taskflow-backend
npm install


Crea un archivo `.env` con:

PORT=4000
DB_NAME=taskflow
DB_USER=postgres
DB_PASSWORD=postgres
DB_HOST=localhost
JWT_SECRET=pon_aqui_una_clave_larga_y_aleatoria


bash
node src/app.js
