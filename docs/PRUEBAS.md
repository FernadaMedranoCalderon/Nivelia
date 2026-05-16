# Pruebas

Comandos:

```bash
npm run test -w @nivelia/shared
npm run test -w @nivelia/api
npm run test -w @nivelia/mobile
npm run build
```

Cobertura mínima implementada:

- Validaciones compartidas de correo, contraseña, ruta y fuentes.
- Auth: hash de contraseña y bloqueo tras 5 intentos.
- Dashboard API: paginación de 5, búsqueda y orden descendente.
- Fuentes: rechazo de YouTube con duración simulada mayor a 120 minutos.
- IA: `MockAiProvider` produce schema válido.

## Evidencia ejecutada

Fecha: 2026-05-13.

| Comando | Resultado |
|---|---|
| `npm install` | Correcto |
| `npm run prisma:generate -w @nivelia/api` | Correcto |
| `npm run test` | Correcto: shared 3, API 5, mobile 2 |
| `npm run build` | Correcto |
| `npm run lint` | Correcto |
| `API_PORT=3000 JWT_SECRET=local-test-secret DATABASE_URL=... npm run start -w @nivelia/api` | Correcto, `/api/health` respondió `ok` |
| `timeout 20s npm run start -w @nivelia/mobile -- --offline --port 8085` | Metro inició y quedó esperando en `http://localhost:8085`; el comando terminó por timeout esperado |
| `npm audit --audit-level=high` | Correcto: sin hallazgos high/critical |
| `docker compose up -d` con grupo `docker` | Correcto: Postgres, Redis y MinIO arriba |
| `npm run prisma:migrate -w @nivelia/api` | Correcto: migración `20260513000000_init` aplicada |
| `npm run prisma:seed -w @nivelia/api` | Correcto |
| Flujo HTTP end-to-end | Correcto: login seed, dashboard, creación de ruta, fuente, generación mock, evaluación y completado |
