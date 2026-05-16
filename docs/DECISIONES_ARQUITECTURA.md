# Decisiones de arquitectura

- Monorepo npm workspaces con `apps/api`, `apps/mobile` y `packages/shared`.
- NestJS modular con guards JWT y validación DTO.
- Prisma + PostgreSQL como persistencia principal.
- Expo Router SDK 54 sin librerías que requieran dev client.
- Zod en paquete compartido para formularios y salida IA.
- Proveedor IA por adaptador: `MockAiProvider` y `OpenAiCompatibleProvider` (OpenRouter, OpenAI).
- Ownership verificado por `userId` en rutas, fuentes, lecciones y evaluaciones.
