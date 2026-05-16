# Prompt maestro para Codex — Proyecto Nivelia

Actúa como arquitecto full-stack, desarrollador móvil con Expo y desarrollador backend TypeScript. Tu tarea es crear el proyecto **Nivelia** usando como fuente de verdad el SRS ISO/IEC/IEEE 29148:2018 entregado al usuario y los archivos `.md` de este paquete.

## Regla principal

No inventes reglas de negocio que contradigan el SRS. Si necesitas completar algo no especificado, marca la decisión como `SUPUESTO_TECNICO` en el código, en el README o en un archivo `docs/decisiones.md`.

## Stack obligatorio

Frontend:
- Expo Go SDK 54.
- TypeScript.
- React Native.
- Expo Router si es compatible con la instalación SDK 54 del proyecto.
- No usar librerías que requieran development build si rompen Expo Go.

Backend elegido:
- NestJS con TypeScript.
- Prisma ORM.
- PostgreSQL.
- Redis + BullMQ para trabajos asíncronos de ingesta, procesamiento y generación de rutas.
- MinIO o S3-compatible para archivos en local.
- OpenAPI/Swagger para documentar API REST.
- WebSocket Gateway para progreso de generación/tutoría dinámica solo cuando sea necesario; si no se implementa completo, dejar stub tipado.

IA:
- Nunca consumir APIs de IA desde la app móvil.
- Implementar `AiProvider` como interfaz/adaptador en backend.
- Crear proveedor `MockAiProvider` por defecto para desarrollo sin costo.
- Dejar proveedor real detrás de variables de entorno, sin exponer llaves.
- Todas las respuestas de IA deben validarse con esquemas antes de persistirse.
- El contenido generado debe estar trazado a fuente, objetivo e instrucción del usuario.

## Objetivo de implementación

Construye un MVP funcional y demostrable que cubra estas capacidades en orden:

1. Registro, inicio de sesión, cierre de sesión, recuperación simulada y protección de rutas.
2. Dashboard con rutas de aprendizaje del usuario: paginación de cinco, orden descendente, búsqueda, tarjetas con nombre, fecha, progreso, tiempo estimado e indicadores de contenido.
3. Creación/configuración de ruta: objetivos, instrucciones, opción con o sin fuentes, validaciones y conservación temporal del formulario.
4. Carga/registro de fuentes: archivos PDF/DOC/DOCX/PPTX, límite de 50 MB, URLs web, YouTube/TikTok, validación visual y progreso. En backend, dejar escaneo malware como servicio stub `MalwareScannerService` con contrato claro.
5. Pipeline asíncrono de generación: extraer o simular extracción, integrar objetivos/instrucciones/fuentes y generar ruta estructurada con lecciones, contenidos y actividades.
6. Navegación de lecciones: secciones, contenido enriquecido, actividades, bloqueo/desbloqueo, progreso y lecciones completadas.
7. Evaluación y retroalimentación: detectar concepto fallido, generar feedback, reencolar ejercicio reformulado, mostrar componente visual diferenciado.
8. Anti-IA básico compatible con Expo Go: bloquear copiar/pegar en evaluación donde sea viable, registrar tiempos por pregunta y pausar cronómetro si se detecta conexión inestable. Audio y keystroke dynamics pueden quedar como contratos/stubs si Expo Go o el tiempo no permite implementarlo completo.
9. Pruebas mínimas: unitarias en backend, validaciones en frontend y pruebas de servicios críticos.

## Estructura esperada del repositorio

```text
nivelia/
  apps/
    mobile/                 # Expo SDK 54 + TypeScript
    api/                    # NestJS
  packages/
    shared/                 # Tipos compartidos, zod schemas, DTOs base
  docs/
    decisiones.md
    trazabilidad.md
    api.md
  docker-compose.yml
  README.md
  .env.example
```

Si la configuración monorepo complica Expo Go, puedes usar dos proyectos hermanos (`mobile/` y `api/`) y mantener `packages/shared` solo si funciona sin romper Metro. Prioriza que Expo Go funcione.

## Reglas de trazabilidad

Cada módulo, endpoint, pantalla y prueba debe declarar los IDs SRS que cubre.

Formato sugerido en comentarios o metadatos:

```ts
/**
 * SRS: RF-12, RF-13, RF-14, RF-15, RF-16, RF-17, RF-20, RF-87
 * RNF: RNF-02, RNF-03, RNF-08, RNF-22, RNF-23, RNF-27
 */
```

Crea `docs/trazabilidad.md` con una tabla:

| ID SRS | Implementación | Prueba | Estado |
|---|---|---|---|
| RF-01 | apps/mobile/... + apps/api/... | auth.spec.ts | Implementado |

## Definición de terminado

Una fase está terminada solo si:

- Compila TypeScript en mobile y API.
- Expo Go levanta sin errores de dependencias nativas incompatibles.
- API NestJS levanta con Docker Compose local.
- Existen `.env.example` y README con comandos.
- Se actualizó `docs/trazabilidad.md`.
- No hay llaves, tokens ni secretos hardcodeados.
- Las reglas de seguridad de IA se respetan.

## Conducta esperada del agente

- Trabaja en pasos pequeños.
- Antes de implementar una fase, revisa la trazabilidad de esa fase.
- Al terminar cada fase, ejecuta pruebas o comandos de validación disponibles.
- Si hay conflicto entre una librería y Expo Go SDK 54, reemplaza la librería por una solución compatible o deja stub documentado.
- Si hay conflicto entre rapidez y seguridad, prioriza seguridad.
- Si hay conflicto entre una idea nueva y el SRS, prioriza el SRS.
