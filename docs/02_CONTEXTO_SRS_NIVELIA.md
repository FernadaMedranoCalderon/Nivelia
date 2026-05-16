# Contexto del SRS — Nivelia

## Identidad del proyecto

Nivelia es una plataforma SaaS de tecnología educativa. Su propósito es transformar materiales de estudio proporcionados por el usuario en rutas de aprendizaje personalizadas, progresivas, gamificadas y apoyadas por inteligencia artificial.

## Alcance funcional

El sistema procesa recursos del usuario, como PDFs, documentos, presentaciones, videos y enlaces, junto con objetivos e instrucciones. Con esa entrada genera lecciones de microaprendizaje, actividades, tutoría dinámica, métricas de aprendizaje y mecanismos Anti-IA.

Nivelia no es un catálogo cerrado de cursos. Depende principalmente de la bibliografía y objetivos proporcionados por el usuario.

## Usuarios y stakeholders

| Stakeholder | Rol | Interés |
|---|---|---|
| Estudiantes universitarios | Usuario final primario | Estudiar mejor, evitar fragmentación y procrastinación. |
| Profesionales | Usuario final secundario | Actualización rápida de conocimientos. |
| Instituciones educativas/empresas | Cliente institucional | Validar dominio real sin trampas apoyadas por IA. |
| Usuario General / Aprendiz | Usuario operativo | Sube fuentes, redacta prompts, completa lecciones y evaluaciones. |

## Funciones principales del sistema

1. **Ingesta y procesamiento de fuentes**: carga de archivos, registro de URLs, validación técnica, escaneo de seguridad y extracción de conceptos.
2. **Generación de rutas personalizadas**: creación de secuencias de aprendizaje a partir de fuentes, objetivos e instrucciones.
3. **Microlecciones**: fragmentación de contenido en unidades breves con teoría, ejemplos y transición entre conceptos.
4. **Evaluación con blindaje Anti-IA**: validación de aprendizaje genuino mediante restricciones de interfaz, análisis de tiempos, audio y dinámica de tecleo cuando sea viable.
5. **Tutoría dinámica**: retroalimentación ante errores, reformulación de ejercicios y sugerencias para regresar al contenido relacionado.
6. **Dashboard y analítica**: listado de rutas, progreso, tiempo estimado, métricas de comprensión/retención y estado de contenido.

## Supuestos técnicos relevantes

- El usuario tiene internet estable.
- El usuario puede usar micrófono para evaluaciones de audio, aunque en el MVP puede quedar como stub si Expo Go limita la implementación.
- El usuario tiene derecho de uso sobre los materiales que sube.
- Los archivos deben contener texto extraíble o audio/transcripciones inteligibles.
- Las APIs de IA pueden fallar, tardar o generar costos; por eso se necesita cola, rate limiting, circuit breaker y proveedor mock.

## Restricciones y prioridades derivadas

- Las llaves de IA deben vivir solo en backend.
- Los archivos deben validarse antes de procesarse.
- Los resultados de IA deben tratarse como datos no confiables hasta validarse.
- El sistema debe aislar recursos por usuario para evitar IDOR.
- La app debe funcionar en Expo Go SDK 54.
- Se debe documentar trazabilidad desde SRS hasta código y pruebas.

## Módulos funcionales sugeridos

| Módulo | Cobertura SRS principal |
|---|---|
| Autenticación y cuenta | RF-01 a RF-11, RF-19 |
| Dashboard | RF-12 a RF-20, RF-25, RF-33, RF-87 |
| Fuentes de estudio | RF-21 a RF-32, RF-46 a RF-49 |
| Configuración de ruta | RF-29, RF-34 a RF-41, RF-47 |
| Generación de ruta | RF-42 a RF-58 |
| Progreso y navegación | RF-18, RF-59 a RF-72 |
| Evaluación y tutoría | RF-66 a RF-80 |
| Anti-IA | RF-81 a RF-86, RNF-11, RNF-13, RNF-19, RNF-34 |
| Calidad, seguridad y operación | RNF-01 a RNF-40, RI-01 a RI-10, RC-01 a RC-10 |

## Principios ISO/IEC/IEEE 29148 aplicados al desarrollo

- Requerimientos identificables: conservar IDs RF/RNF/RI/RC.
- Requerimientos verificables: cada historia debe tener criterio de aceptación observable.
- Trazabilidad bidireccional: de stakeholder/SRS a historia, código y prueba.
- Consistencia: no implementar reglas que contradigan IDs del SRS; documentar conflictos.
- Factibilidad: dividir características de IA, audio y Anti-IA en contratos, mocks y evolución incremental.
- No ambigüedad: los DTOs, endpoints y pantallas deben usar nombres explícitos del dominio.
