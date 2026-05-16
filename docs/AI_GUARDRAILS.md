# Guardrails de IA

- La app móvil nunca consume IA directamente.
- Las llaves viven solo en backend mediante `.env`.
- `AI_PROVIDER=mock` o falta de `OPENROUTER_API_KEY`/`AI_API_KEY` activa `MockAiProvider`.
- `OpenAiCompatibleProvider` encapsula fuentes como contenido no confiable y solicita JSON estricto.
- La salida se valida con `generatedRouteSchema` antes de persistir.
- Los logs de IA guardan metadatos de longitud y conteo, no prompts completos ni contenido de archivos.
- La extracción real, malware scan, audio y keystroke dynamics están preparados como stubs MVP y no almacenan biometría.
