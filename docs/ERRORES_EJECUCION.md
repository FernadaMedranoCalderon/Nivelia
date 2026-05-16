# Errores de ejecución

## Docker no disponible en este entorno

Comando:

```bash
docker compose up -d
```

Error:

```text
/bin/bash: line 1: docker: command not found
```

Impacto: no fue posible levantar PostgreSQL/Redis/MinIO ni ejecutar migración y seed contra una base local desde este contenedor.

Solución: instalar Docker o Podman compatible con Docker Compose y ejecutar:

```bash
docker compose up -d
npm run prisma:migrate -w @nivelia/api
npm run prisma:seed -w @nivelia/api
```

Estado actualizado: resuelto el 2026-05-14 tras instalar Docker y ejecutar los comandos mediante grupo `docker`.

## Vulnerabilidades moderadas transitivas de Expo/PostCSS

Comando:

```bash
npm audit --audit-level=high
```

Resultado: sin vulnerabilidades altas o críticas. NPM reporta 4 moderadas por `postcss` vía dependencias transitivas de Expo. El fix automático sugerido instala `expo@49.0.23`, lo que rompe el requisito explícito de Expo Go SDK 54, por lo que no se aplicó.
