# Verificación, pruebas y criterios de calidad

## Objetivo

Demostrar que el proyecto implementa el SRS con trazabilidad, consistencia y evidencia de pruebas.

## Matriz de pruebas mínimas

| Área | Pruebas mínimas | SRS |
|---|---|---|
| Auth | Validación correo, contraseña, login correcto, login incorrecto, bloqueo 5 intentos | RF-01 a RF-10 |
| Registro | Correo duplicado, complejidad contraseña, longitud mínima | RF-04 a RF-07 |
| Dashboard | Listado propio, orden descendente, paginación de 5, búsqueda, estado vacío | RF-12 a RF-20 |
| Fuentes | Extensión permitida, extensión inválida, 50 MB, URL permitida, URL inválida | RF-21 a RF-32 |
| Configuración | Objetivo min 10, instrucciones requeridas/max 1000, conservar draft | RF-34 a RF-41 |
| Generación | MockAiProvider produce schema válido, job cambia estados, errores controlados | RF-42 a RF-59 |
| Lecciones | Bloqueo/desbloqueo, contenido consumido, lección completada | RF-60 a RF-72 |
| Feedback | Concepto fallido, feedback, reencolamiento persistente | RF-73 a RF-80 |
| Evaluación | Timer, tiempo agotado, pausa por red, señales Anti-IA | RF-81 a RF-86 |
| Seguridad | Ownership, rate limiting, sanitización, prompt injection básico | RNF-16 a RNF-22 |

## Comandos esperados

API:

```bash
cd apps/api
npm run lint
npm run test
npm run build
npm run start:dev
```

Mobile:

```bash
cd apps/mobile
npm run lint
npm run typecheck
npx expo start
```

Si algún comando no existe, Codex debe crearlo o documentar por qué no aplica.

## Definition of Done global

- TypeScript sin errores.
- README con instalación en Fedora/Linux.
- Docker Compose funcional para Postgres, Redis y MinIO.
- API documentada con Swagger/OpenAPI.
- `.env.example` sin secretos reales.
- Trazabilidad actualizada.
- Pruebas mínimas ejecutables.
- Stubs documentados.
- Expo Go SDK 54 no roto por dependencias nativas incompatibles.

## Formato de `docs/trazabilidad.md`

```md
# Trazabilidad SRS → Implementación → Pruebas

| ID SRS | Historia | Código | Prueba | Estado | Notas |
|---|---|---|---|---|---|
| RF-01 | US-01 | apps/mobile/app/(auth)/login.tsx; apps/api/src/auth | auth.service.spec.ts | Implementado | Captura credenciales |
```

Estados permitidos:

- `Implementado`
- `Parcial`
- `Stub`
- `Pendiente`
- `No aplica en MVP`

## Revisión de consistencia

Antes de terminar, revisar:

1. ¿Algún endpoint no tiene ID SRS asociado?
2. ¿Alguna historia no tiene prueba o justificación?
3. ¿Se implementó algo fuera del SRS sin marcarlo como supuesto?
4. ¿La app móvil usa algo incompatible con Expo Go?
5. ¿Se expuso una API key en frontend o repositorio?
6. ¿Los contenidos generados por IA se validan antes de persistir?
7. ¿Los recursos se filtran por usuario?
