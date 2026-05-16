# API Nivelia

Base local: `http://localhost:3000/api`

Swagger: `http://localhost:3000/api/docs`

Endpoints implementados:

| Método | Ruta | Auth | Descripción |
|---|---|---|---|
| GET | `/health` | No | Healthcheck |
| POST | `/auth/register` | No | Registro con hash bcrypt |
| POST | `/auth/login` | No | Login con JWT y bloqueo tras 5 fallos |
| POST | `/auth/logout` | No | Logout lógico cliente |
| POST | `/auth/password-reset/request` | No | Recuperación simulada segura |
| GET | `/auth/me` | Sí | Usuario actual |
| GET | `/routes` | Sí | Dashboard paginado de 5, búsqueda y progreso |
| POST | `/routes` | Sí | Crear ruta draft |
| GET | `/routes/:id` | Sí | Detalle con fuentes, lecciones y progreso |
| PATCH | `/routes/:id` | Sí | Actualizar campos básicos |
| DELETE | `/routes/:id` | Sí | Eliminar ruta propia |
| POST | `/routes/:id/sources` | Sí | Registrar archivo como metadatos o URL |
| GET | `/routes/:id/sources` | Sí | Listar fuentes |
| POST | `/routes/:id/generate` | Sí | Generar lecciones con IA mock o proveedor real |
| GET | `/routes/:id/lessons` | Sí | Listar lecciones |
| GET | `/lessons/:id` | Sí | Detalle de lección |
| POST | `/lessons/:id/complete` | Sí | Completar lección |
| POST | `/lessons/:id/assessments/attempt` | Sí | Evaluación básica con feedback |
