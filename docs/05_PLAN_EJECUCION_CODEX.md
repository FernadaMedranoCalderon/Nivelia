# Plan de ejecución para Codex

## Fase 0 — Inicialización del repositorio

Objetivo: crear estructura base que compile.

Tareas:

1. Crear repositorio `nivelia`.
2. Crear `apps/mobile` con Expo Go SDK 54 y TypeScript.
3. Crear `apps/api` con NestJS y TypeScript.
4. Crear Docker Compose con PostgreSQL, Redis y MinIO.
5. Crear `.env.example` raíz y por app.
6. Crear `docs/trazabilidad.md`, `docs/decisiones.md`, `docs/api.md`.
7. Verificar que mobile y api compilan.

Comandos orientativos:

```bash
# Mobile: usar plantilla Expo compatible con SDK 54.
# No actualizar a SDK 55+ si el usuario pidió SDK 54.

# API
npm i -g @nestjs/cli
nest new apps/api

# Infra local
docker compose up -d
```

Criterio de salida:

- `apps/mobile` corre en Expo Go.
- `apps/api` responde healthcheck.
- Docker levanta servicios locales.

## Fase 1 — Autenticación y sesión

Cobertura: RF-01 a RF-11, RF-19.

Tareas:

1. Prisma: `User`, `Session`, `PasswordResetToken`.
2. API: registro, login, refresh/logout, recuperación simulada.
3. Seguridad: hash, JWT, bloqueo 5 intentos/15 minutos, rate limiting.
4. Mobile: pantallas login, registro y recuperación.
5. Validaciones de correo y contraseña.
6. Guard de sesión para dashboard.

Criterio de salida:

- Usuario puede registrarse e iniciar sesión.
- Dashboard no se abre sin sesión.
- Errores cumplen criterios SRS.

## Fase 2 — Dashboard de rutas

Cobertura: RF-12 a RF-20, RF-25, RF-33, RF-87.

Tareas:

1. Prisma: `LearningRoute`, `Lesson`, `LessonProgress` mínimo.
2. API: listar rutas propias con paginación de 5, orden descendente y búsqueda por nombre.
3. Mobile: tarjetas con nombre, fecha, progreso, tiempo estimado, indicador con/sin contenido.
4. Estado vacío.
5. Navegación a detalle de ruta.

Criterio de salida:

- No se muestran rutas de otros usuarios.
- Búsqueda, paginación y orden funcionan.

## Fase 3 — Configuración de ruta y fuentes

Cobertura: RF-21 a RF-41, RF-87.

Tareas:

1. Mobile: wizard para objetivos, instrucciones y fuentes.
2. Validar objetivos mínimo 10 caracteres.
3. Validar instrucciones obligatorias y máximo 1000 caracteres.
4. Conservar texto al navegar atrás.
5. Soportar opción “Configurar sin fuentes”.
6. Carga de archivos: extensiones permitidas, 50 MB, progreso.
7. Registro de URLs: web, YouTube, TikTok.
8. API: `StudySource`, `UploadedFile`, validadores.
9. Stub de malware scanner.

Criterio de salida:

- Se puede crear ruta draft con o sin fuentes.
- Se rechazan archivos/URLs inválidos.

## Fase 4 — Pipeline de ingesta y generación IA

Cobertura: RF-42 a RF-59, RNF-01, RNF-18, RNF-31, RNF-35, RC-01, RC-05.

Tareas:

1. BullMQ: cola `ingestion` y `generation`.
2. `AiProvider` interface.
3. `MockAiProvider` genera ruta estructurada realista.
4. Validar salida IA con schema.
5. Persistir `Lesson`, `ContentBlock`, `Activity`.
6. WebSocket o polling para progreso.
7. Mostrar datos curiosos durante generación.

Criterio de salida:

- Una ruta se genera desde objetivos/instrucciones y fuentes simuladas.
- La generación no bloquea la API.
- La app muestra progreso.

## Fase 5 — Lecciones, actividades y progreso

Cobertura: RF-60 a RF-72.

Tareas:

1. Vista de ruta con secciones, objetivos y tiempo restante.
2. Vista de lección con contenido enriquecido.
3. Actividades con formato enriquecido.
4. Reglas de bloqueo: teoría antes de actividades, actividades antes de evaluación.
5. Estados visuales: bloqueada, desbloqueada, completada.
6. Persistir contenido consumido y lecciones completadas.

Criterio de salida:

- El usuario avanza de manera secuencial.
- El progreso se refleja en dashboard.

## Fase 6 — Evaluación, feedback y Anti-IA básico

Cobertura: RF-73 a RF-86.

Tareas:

1. Evaluaciones con timer por pregunta.
2. Marcar no contestada al agotar tiempo.
3. Pausar timer por conexión inestable.
4. Inhabilitar copiar/pegar donde React Native lo permita.
5. Registrar tiempo de respuesta por pregunta.
6. Detectar concepto asociado a error.
7. Generar feedback con MockAiProvider.
8. Reencolar ejercicio reformulado y persistirlo.
9. Stub de audio/typing dynamics si no es viable en Expo Go.

Criterio de salida:

- Hay flujo de evaluación trazable.
- El feedback aparece en componente visual diferenciado.
- Anti-IA básico no rompe Expo Go.

## Fase 7 — Calidad, documentación y limpieza

Cobertura: RNF-01 a RNF-40, RI-01 a RI-10, RC-01 a RC-10.

Tareas:

1. OpenAPI/Swagger.
2. README con instalación en Linux.
3. Pruebas unitarias de servicios críticos.
4. Validar `npm run lint`, `npm run test`, `npm run build` si existen.
5. Revisar `.env.example`.
6. Actualizar `docs/trazabilidad.md`.
7. Documentar stubs y deuda técnica.

Criterio de salida:

- El proyecto puede ejecutarse localmente.
- La trazabilidad muestra qué se implementó, qué quedó stub y qué falta.

## Estrategia de commits sugerida

```bash
git add . && git commit -m "chore: initialize Nivelia monorepo"
git add . && git commit -m "feat(auth): implement SRS auth flows RF-01 RF-11"
git add . && git commit -m "feat(dashboard): implement route dashboard RF-12 RF-20"
git add . && git commit -m "feat(sources): implement study source validation RF-21 RF-32"
git add . && git commit -m "feat(ai): add generation pipeline with mock provider RF-42 RF-59"
git add . && git commit -m "feat(lessons): implement lesson progress RF-60 RF-72"
git add . && git commit -m "feat(evaluation): implement feedback and anti-ai basics RF-73 RF-86"
git add . && git commit -m "docs: update traceability and quality evidence"
```
