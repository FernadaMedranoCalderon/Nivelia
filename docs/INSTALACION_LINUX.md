# Instalación en Linux/Fedora

## Requisitos

- Node.js 22 LTS o compatible.
- Docker y Docker Compose.
- Expo Go en el dispositivo móvil.

## Pasos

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

Credenciales seed:

- Correo: `demo@nivelia.local`
- Contraseña: `Nivelia1!`
