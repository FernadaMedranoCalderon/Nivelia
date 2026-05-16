# Nivelia

Nivelia es una app móvil educativa que transforma objetivos, instrucciones y fuentes de estudio en rutas de microaprendizaje con lecciones, progreso y evaluación básica.

## Stack

- Mobile: Expo Go SDK 54, React Native, TypeScript, Expo Router, React Hook Form, Zod, Zustand y AsyncStorage.
- API: NestJS, TypeScript, Prisma, PostgreSQL, JWT, bcrypt y Swagger.
- IA: `AiProvider` con `MockAiProvider` por defecto y proveedor compatible con OpenAI por `.env`.

## Ejecutar

```bash
cp .env.example .env
npm install
npm run build -w @nivelia/shared
npm run prisma:generate -w @nivelia/api
docker compose up -d
npm run prisma:migrate -w @nivelia/api
npm run prisma:seed -w @nivelia/api
npm run start:dev -w @nivelia/api
```

En otra terminal:

```bash
EXPO_PUBLIC_API_URL=http://TU_IP_LOCAL:3000/api npm run start -w @nivelia/mobile
```

## Flujo de prueba

1. Entra con `demo@nivelia.local` / `Nivelia1!` o registra una cuenta.
2. Crea una ruta desde `/routes/new`.
3. Agrega una fuente o activa “Configurar sin fuentes”.
4. Genera la ruta.
5. Abre una lección, responde la evaluación y marca progreso.

## Comandos de calidad

```bash
npm run test
npm run build
npm run lint
```

La API publica Swagger en `http://localhost:3000/api/docs`.
