# Nivelia — Paquete de contexto para Codex

Este paquete convierte el SRS de Nivelia en instrucciones accionables para un agente Codex en terminal.

## Orden recomendado de lectura para Codex

1. `01_PROMPT_MAESTRO_CODEX.md`
2. `02_CONTEXTO_SRS_NIVELIA.md`
3. `03_HISTORIAS_USUARIO_TRAZABILIDAD.md`
4. `04_ARQUITECTURA_TECNICA.md`
5. `05_PLAN_EJECUCION_CODEX.md`
6. `06_CONTRATOS_API_MODELOS_DATOS.md`
7. `07_GUARDRAILS_IA_SEGURIDAD.md`
8. `08_VERIFICACION_CALIDAD_PRUEBAS.md`
9. `09_INVENTARIO_REQUERIMIENTOS_SRS.md`

## Fuente de verdad

La fuente contractual es el SRS: `Nivelia SRS_ISO29148_2018 (Version 2).docx`.

Estos `.md` no sustituyen el SRS; lo traducen a backlog, arquitectura y plan de ejecución para desarrollo.

## Decisión técnica principal

- Frontend móvil: Expo Go SDK 54 con TypeScript.
- Backend elegido: NestJS con TypeScript.
- Persistencia: PostgreSQL con Prisma.
- Procesos pesados: Redis + BullMQ.
- Archivos: almacenamiento S3-compatible, usando MinIO en local.
- IA: adaptador backend con proveedor intercambiable. No llamar IA desde el cliente móvil.

## Advertencias de consistencia detectadas

- El SRS menciona microaprendizaje de 3 a 5 minutos en el alcance, pero varios RF/RNF hablan de 5 a 7 minutos. Para implementación, respetar los criterios verificables específicos de RF-43, RF-55, RF-56 y RNF-28. Si una pantalla usa texto comercial, puede hablar de microlecciones breves sin fijar rango contradictorio.
- En algunos IDs aparece `RF-2` o `RF-3`; normalizar internamente como `RF-02` y `RF-03`.
- La tabla de contenido menciona RI-04 y RI-05, pero las tablas extraídas incluyen RI-01, RI-02, RI-03, RI-06, RI-07, RI-08, RI-09 y RI-10. No inventar RI-04/RI-05 salvo que el SRS original se corrija.
- Las prioridades MoSCoW aparecen sin marcar. Para MVP, priorizar por dependencia funcional, seguridad, demo académica y riesgo técnico.

## Cómo usarlo con Codex en terminal

Copia estos archivos al directorio raíz del repositorio y pide a Codex que lea el prompt maestro. Ejemplo:

```bash
mkdir nivelia && cd nivelia
# Copia aquí los .md de este paquete.
# Después abre Codex en terminal y pega el contenido de 01_PROMPT_MAESTRO_CODEX.md.
```

Trabajo recomendado: ejecutar por fases, validar pruebas y hacer commits pequeños al cerrar cada fase.
