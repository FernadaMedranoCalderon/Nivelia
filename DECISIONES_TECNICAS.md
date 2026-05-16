# Decisiones técnicas Nivelia

| ID | Decisión | Justificación |
|---|---|---|
| SUPUESTO_TECNICO-01 | El endpoint de fuentes registra metadatos de archivo en JSON en lugar de multipart real. | El SRS permite almacenamiento de metadatos y extracción simulada para MVP; mantiene validación de extensión y 50 MB. |
| SUPUESTO_TECNICO-02 | La extracción de fuentes, malware scan, audio y dinámica de tecleo quedan como stubs funcionales documentados. | Son integraciones costosas o limitadas por Expo Go; se conserva contrato y evidencia en DB. |
| SUPUESTO_TECNICO-03 | La generación se ejecuta síncrona en el endpoint MVP. | Permite demo verificable. La arquitectura separa `AiProvider` para moverlo a cola BullMQ sin cambiar el contrato móvil. |
| SUPUESTO_TECNICO-04 | La validación básica de URL se limita a formato HTTP/HTTPS y clasificación de host. | Evita falsos negativos por redes locales o CORS durante demo; el worker futuro hará HEAD/fetch con allowlist. |
| SUPUESTO_TECNICO-05 | Prisma conecta de forma lazy en la primera consulta y no durante `onModuleInit`. | Permite que `/health` arranque en entornos sin PostgreSQL local; las operaciones funcionales siguen requiriendo `DATABASE_URL`. |
