# Arquitectura técnica propuesta

## Decisión de backend

Framework elegido: **NestJS con TypeScript**.

Razón: el proyecto requiere módulos separados, validación fuerte, seguridad, documentación OpenAPI, WebSockets, trabajos asíncronos, adaptadores de IA y pruebas. NestJS encaja mejor que un backend Express simple porque ofrece arquitectura modular desde el inicio.

## Arquitectura general

```text
Expo Go SDK 54 Mobile App
        |
        | HTTPS REST + JWT
        v
NestJS API Gateway / Backend
        |
        | Prisma
        v
PostgreSQL
        |
        +--> Redis + BullMQ para jobs
        |
        +--> MinIO/S3 para archivos
        |
        +--> AiProviderAdapter -> Mock/OpenAI/Azure/etc.
        |
        +--> SpeechToTextAdapter -> Stub/Proveedor real
```

## Principios de arquitectura

- El frontend nunca conoce llaves de IA.
- La app móvil solo consume API propia.
- Los módulos de IA son reemplazables mediante interfaces.
- Los documentos subidos se tratan como contenido no confiable.
- Todo recurso pertenece a un usuario y se valida autorización en backend.
- Las tareas lentas se procesan en cola.
- Las salidas de IA se validan antes de mostrarse o guardarse.
- El MVP debe funcionar sin pagar IA usando `MockAiProvider`.

## Estructura de carpetas sugerida

```text
apps/api/src/
  app.module.ts
  main.ts
  common/
    decorators/srs.decorator.ts
    filters/http-exception.filter.ts
    guards/jwt-auth.guard.ts
    interceptors/request-id.interceptor.ts
    pipes/zod-validation.pipe.ts
  config/
  auth/
  users/
  learning-routes/
  sources/
  ingestion/
  generation/
  lessons/
  activities/
  evaluations/
  feedback/
  anti-ai/
  ai/
    ai-provider.interface.ts
    mock-ai.provider.ts
    ai.service.ts
  storage/
  prisma/
  websocket/

apps/mobile/
  app/
    (auth)/login.tsx
    (auth)/register.tsx
    (tabs)/dashboard.tsx
    route/[id]/index.tsx
    route/[id]/lesson/[lessonId].tsx
    route/new/index.tsx
    route/new/sources.tsx
    route/new/generating.tsx
    evaluation/[lessonId].tsx
  src/
    api/
    components/
    features/
      auth/
      dashboard/
      routes/
      sources/
      lessons/
      evaluation/
    stores/
    schemas/
    utils/

packages/shared/
  src/
    dto/
    schemas/
    types/
```

## Módulos backend

| Módulo | Responsabilidad | SRS |
|---|---|---|
| AuthModule | Registro, login, tokens, bloqueo, recuperación | RF-01 a RF-11, RF-19 |
| UsersModule | Perfil del usuario y estilo de aprendizaje | RF-42, RNF-22 |
| LearningRoutesModule | CRUD/listado de rutas, progreso, búsqueda | RF-12 a RF-20, RF-25, RF-33, RF-87 |
| SourcesModule | Carga/registro/validación de fuentes | RF-21 a RF-32 |
| IngestionModule | Extracción de contenido y chunks | RF-46, RF-48, RF-49 |
| GenerationModule | Generación de rutas, lecciones y actividades | RF-42 a RF-58 |
| LessonsModule | Navegación, estados, contenidos | RF-60 a RF-72 |
| ActivitiesModule | Actividades y requisitos de avance | RF-53, RF-54, RF-65 a RF-72 |
| FeedbackModule | Conceptos fallidos, feedback y reencolamiento | RF-73 a RF-80 |
| EvaluationModule | Evaluación, timer, respuestas, intentos | RF-66, RF-81 a RF-86 |
| AntiAiModule | Señales Anti-IA, audio/typing stubs | RF-81 a RF-86, RNF-11, RNF-19, RNF-34 |
| AiModule | Adaptador de proveedor IA, validación de salida | RNF-18, RNF-31, RNF-35, RC-01 |
| StorageModule | Archivos y URLs firmadas | RF-21, RNF-16, RI-08 |

## Frontend móvil

Pantallas mínimas:

1. Login.
2. Registro.
3. Recuperación de contraseña.
4. Dashboard.
5. Crear ruta: objetivos/instrucciones.
6. Crear ruta: fuentes.
7. Generando ruta.
8. Vista de ruta/lecciones.
9. Vista de lección.
10. Evaluación.
11. Feedback/error persistente.

Estado sugerido:

- TanStack Query o capa propia para cache de API.
- Zustand o Context para sesión y draft temporal de ruta.
- Validaciones con Zod compartidas con backend cuando sea posible.

## Servicios externos y stubs

| Servicio | Implementación MVP | Implementación futura |
|---|---|---|
| IA generativa | MockAiProvider | OpenAI/Azure/Anthropic/Gemini mediante adaptador |
| Speech-to-Text | Stub que registra pendiente | Proveedor real con manejo efímero |
| Malware scan | Stub aprobado/rechazado configurable | ClamAV o servicio cloud |
| Extracción PDF/DOCX/PPTX | Simulada o básica | Workers especializados |
| YouTube/TikTok metadata | Validación URL + duración simulada si no hay API | API/metadata provider oficial o scraper permitido |

## Seguridad base

- Hash de contraseña con Argon2 o bcrypt.
- JWT de corta duración + refresh token seguro.
- Rate limiting por IP/usuario en login y endpoints IA.
- Validación DTO con Zod o class-validator.
- Sanitización de HTML/Markdown generado.
- Autorización por ownership en cada consulta.
- Variables de entorno obligatorias en `.env.example`.
- Logs sin datos sensibles.

## Convenciones de nombres

- Entidades en inglés técnico: `LearningRoute`, `Lesson`, `StudySource`, `EvaluationAttempt`.
- Textos UI en español.
- IDs SRS en comentarios o decoradores.
- Commits por fase: `feat(auth): implement RF-01 RF-03 login flow`.
