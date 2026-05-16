# Trazabilidad SRS -> implementación -> pruebas

| Requerimiento SRS | Historia de usuario | Implementado en | Endpoint/Pantalla | Prueba relacionada | Estado |
|---|---|---|---|---|---|
| RF-01 a RF-03, RF-09, RF-10 | US-01 | `apps/api/src/auth`, `apps/mobile/app/login.tsx` | `POST /auth/login`, `/login` | `auth.service.spec.ts` | Implementado |
| RF-04 a RF-07 | US-02 | `apps/api/src/auth`, `packages/shared/src/index.ts`, `apps/mobile/app/register.tsx` | `POST /auth/register`, `/register` | `index.test.ts`, `forms.test.ts`, `auth.service.spec.ts` | Implementado |
| RF-08 | US-03 | `apps/api/src/auth/auth.service.ts`, `AuthAttempt` | `POST /auth/login` | `auth.service.spec.ts` | Implementado |
| RF-11 | US-04 | `apps/api/src/auth/auth.controller.ts` | `POST /auth/password-reset/request` | No dedicada | Implementado parcialmente |
| RF-12 a RF-20, RF-25, RF-33 | US-05 a US-08 | `apps/api/src/routes`, `apps/mobile/app/dashboard.tsx` | `GET /routes`, `/dashboard` | `routes.service.spec.ts` | Implementado |
| RF-21, RF-22, RF-27, RF-28, RF-30 | US-09 | `apps/api/src/sources`, `apps/mobile/app/routes/new.tsx` | `POST /routes/:id/sources`, `/routes/new` | `index.test.ts`, `forms.test.ts` | Implementado |
| RF-23, RF-24, RF-31, RF-32 | US-11 | `apps/api/src/sources/sources.service.ts` | `POST /routes/:id/sources` | `sources.service.spec.ts` | Implementado parcialmente |
| RF-26, RF-46 | US-10, US-14 | `LearningSource.extractedSummary`, docs | `POST /routes/:id/sources` | No dedicada | Preparado arquitectónicamente |
| RF-29, RF-34 a RF-41 | US-12, US-13 | `CreateRouteDto`, `createRouteSchema`, `/routes/new` | `POST /routes`, `/routes/new` | `index.test.ts`, `forms.test.ts` | Implementado |
| RF-42 a RF-45, RF-47, RF-50 a RF-58 | US-15 a US-17 | `apps/api/src/ai`, `apps/api/src/routes/routes.service.ts` | `POST /routes/:id/generate` | `ai.service.spec.ts` | Implementado |
| RF-48, RF-49 | US-12, US-14 | `MockAiProvider` sin fuentes | `POST /routes/:id/generate` | `ai.service.spec.ts` | Preparado arquitectónicamente |
| RF-59 | US-18 | `apps/mobile/app/routes/new.tsx` | `/routes/new` | No dedicada | Implementado parcialmente |
| RF-60 a RF-65 | US-19 | `apps/api/src/lessons`, `apps/mobile/app/routes/[id].tsx`, `apps/mobile/app/lessons/[id].tsx` | `GET /routes/:id`, `GET /lessons/:id` | Build/typecheck | Implementado |
| RF-66 a RF-72 | US-20 | `apps/api/src/lessons`, `apps/api/src/evaluations` | `POST /lessons/:id/complete`, `POST /lessons/:id/assessments/attempt` | Build/typecheck | Implementado parcialmente |
| RF-73 a RF-80 | US-21, US-22 | `AiService.generateFeedback`, `EvaluationsService` | `POST /lessons/:id/assessments/attempt` | Build/typecheck | Implementado parcialmente |
| RF-81 a RF-86 | US-23, US-24 | `antiAiSignals`, `contextMenuHidden`, timer UI | `/lessons/[id]`, attempt endpoint | Build/typecheck | Preparado arquitectónicamente |
| RNF seguridad, RI-01, RI-09, RC privacidad | US-25 | JWT guard, bcrypt, ownership checks, logs sin prompt completo | Endpoints privados | Pruebas auth/rutas | Implementado |
