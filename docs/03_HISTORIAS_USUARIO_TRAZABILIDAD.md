# Historias de usuario y trazabilidad

## Convención

- `US-XX`: historia de usuario derivada del SRS.
- `RF/RNF/RI/RC`: IDs originales del SRS.
- Prioridad de MVP asignada por dependencia y riesgo, porque el SRS no marca explícitamente MoSCoW.
- Los criterios se expresan en formato verificable: dado/cuando/entonces.

## Épicas

| Épica | Nombre | IDs SRS principales |
|---|---|---|
| EP-01 | Autenticación y cuenta | RF-01 a RF-11, RF-19, RNF-16, RNF-17, RNF-20, RNF-22, RI-09, RC-09 |
| EP-02 | Dashboard de rutas | RF-12 a RF-20, RF-25, RF-33, RF-87, RI-03 |
| EP-03 | Ingesta de fuentes | RF-21 a RF-32, RF-46 a RF-49, RNF-12, RNF-18, RNF-21, RC-05, RC-10 |
| EP-04 | Configuración de rutas | RF-29, RF-34 a RF-41, RF-47 |
| EP-05 | Generación de microlecciones | RF-42 a RF-58, RNF-01, RNF-28, RNF-31, RC-01, RC-05 |
| EP-06 | Navegación, progreso y bloqueo | RF-18, RF-59 a RF-72 |
| EP-07 | Evaluación y tutoría dinámica | RF-66 a RF-80, RNF-10, RI-02, RI-10 |
| EP-08 | Anti-IA y validación genuina | RF-81 a RF-86, RNF-11, RNF-13, RNF-19, RNF-34, RI-07, RC-03 |
| EP-09 | Calidad, seguridad y operación | RNF-01 a RNF-40, RI-01 a RI-10, RC-01 a RC-10 |

## Backlog MVP trazable

| ID | Historia de usuario | Criterios de aceptación mínimos | Trazabilidad | Prioridad MVP |
|---|---|---|---|---|
| US-01 | Como usuario, quiero iniciar sesión con correo y contraseña para acceder a mis rutas. | Dado un correo y contraseña válidos, cuando envío el formulario, entonces entro al dashboard. Si faltan campos o el correo no tiene formato válido, se muestra error. | RF-01, RF-02, RF-03, RF-09, RF-10, RNF-16, RNF-17, RI-09 | Alta |
| US-02 | Como usuario, quiero crear una cuenta segura para usar Nivelia. | Dado un correo disponible y contraseña con mínimo 8 caracteres, mayúscula, minúscula, número y especial, cuando registro la cuenta, entonces se crea el usuario. Si el correo ya existe o la contraseña falla, se muestra error. | RF-04, RF-05, RF-06, RF-07, RNF-16, RNF-22, RC-09 | Alta |
| US-03 | Como sistema, quiero bloquear intentos fallidos para reducir fuerza bruta. | Dado que una cuenta falla cinco veces seguidas, cuando ocurre el quinto intento, entonces se bloquea 15 minutos y se informa al usuario. | RF-08, RF-10, RNF-20, RC-08 | Media |
| US-04 | Como usuario, quiero solicitar recuperación de contraseña para recuperar acceso. | Dado un correo registrado, cuando solicito recuperación, entonces se genera un enlace o flujo simulado. Si no existe, no se revela información sensible. | RF-11, RNF-16, RNF-17, RC-09 | Media |
| US-05 | Como usuario autenticado, quiero ver mis rutas en un dashboard para continuar mi estudio. | Dado que tengo rutas, cuando entro al dashboard, entonces veo tarjetas propias, ordenadas de más reciente a antigua y paginadas en grupos de cinco. | RF-12, RF-13, RF-14, RF-19, RNF-02, RNF-03, RNF-22, RI-03 | Alta |
| US-06 | Como usuario, quiero identificar información clave de cada ruta para decidir cuál abrir. | Cada tarjeta muestra nombre, fecha, porcentaje de progreso, tiempo estimado e indicador de si tiene contenido cargado o no. | RF-15, RF-16, RF-17, RF-25, RF-33, RF-87, RNF-08 | Alta |
| US-07 | Como usuario, quiero buscar rutas por nombre para encontrar rápidamente una ruta. | Dado texto en búsqueda, cuando coincide con el nombre, solo se muestran rutas coincidentes; si borro el texto, vuelve el listado completo. | RF-20, RNF-03, RNF-24 | Media |
| US-08 | Como usuario, quiero abrir una ruta desde el dashboard para ver sus lecciones. | Dado que selecciono una ruta propia, cuando la app navega, entonces veo únicamente lecciones de esa ruta y conserva mi progreso. | RF-18, RNF-22 | Alta |
| US-09 | Como usuario, quiero cargar archivos compatibles como fuente de estudio. | Acepta PDF, DOCX, DOC y PPTX; rechaza otras extensiones; valida máximo 50 MB; muestra progreso y confirmación de carga. | RF-21, RF-22, RF-27, RF-28, RF-30, RNF-12, RNF-23, RNF-27, RC-05 | Alta |
| US-10 | Como sistema, quiero escanear archivos antes de procesarlos para reducir riesgos. | Dado un archivo cargado, cuando termina el escaneo, entonces solo los archivos aprobados pasan a procesamiento; malware queda bloqueado. En MVP puede ser stub documentado. | RF-26, RNF-16, RNF-18, RNF-21, RC-09, RC-10 | Media |
| US-11 | Como usuario, quiero registrar enlaces de YouTube, TikTok y páginas web para usarlos como fuentes. | Acepta URLs válidas y accesibles; YouTube no debe exceder 120 minutos; rechaza plataformas no permitidas o enlaces inaccesibles. | RF-23, RF-24, RF-31, RF-32, RNF-23, RC-10 | Alta |
| US-12 | Como usuario, quiero configurar una ruta sin fuentes propias para estudiar solo con mis objetivos. | Si elijo configurar sin fuentes e ingreso objetivos e instrucciones válidos, puedo generar ruta; si faltan objetivos o instrucciones, se bloquea. | RF-29, RF-34, RF-36, RF-37, RF-41, RNF-18 | Alta |
| US-13 | Como usuario, quiero escribir objetivos e instrucciones con ayuda visual para redactarlos mejor. | Los campos muestran ejemplos cuando están vacíos, respetan límite de 1000 caracteres en instrucciones y conservan texto al navegar atrás. | RF-34, RF-35, RF-38, RF-39, RF-40, RNF-24, RNF-29, RNF-32 | Media |
| US-14 | Como sistema, quiero extraer contenido de fuentes cargadas para alimentar la generación de la ruta. | Dado un archivo o enlace válido, cuando se procesa, entonces se extraen fragmentos/conceptos y quedan asociados a la ruta. | RF-46, RF-48, RF-49, RNF-01, RNF-31, RC-01, RC-05 | Alta |
| US-15 | Como usuario, quiero generar una ruta estructurada desde fuentes, objetivos e instrucciones. | La ruta generada integra fuentes, objetivos e instrucciones, produce lecciones con título, descripción, contenidos y actividades alineadas. | RF-42, RF-47, RF-50, RF-51, RF-52, RF-53, RF-54, RF-57, RF-58 | Alta |
| US-16 | Como usuario, quiero estudiar microlecciones de duración breve para evitar sobrecarga cognitiva. | El contenido y las actividades se fragmentan en unidades estimadas de 5 a 7 minutos; lecturas de 800 a 1200 palabras cuando aplique. | RF-43, RF-55, RF-56, RNF-28 | Alta |
| US-17 | Como usuario, quiero recibir contenido enriquecido según el tema para entender conceptos. | Cuando el tema requiere comparación o relaciones, se generan tablas comparativas o mapas conceptuales; si no aplica, se omiten sin forzar contenido artificial. | RF-44, RF-45, RF-64, RNF-21 | Media |
| US-18 | Como usuario, quiero ver progreso de generación para saber que el sistema está trabajando. | Mientras se genera la ruta se muestran datos curiosos y progreso; la app no queda en estado silencioso. | RF-59, RNF-23, RI-02, RI-10 | Media |
| US-19 | Como usuario, quiero navegar la ruta por secciones para avanzar de forma ordenada. | La vista muestra secciones principales, objetivos, contenido, actividades y tiempo aproximado de finalización. | RF-60, RF-61, RF-62, RF-63, RI-01, RI-03 | Alta |
| US-20 | Como sistema, quiero bloquear contenido o evaluaciones hasta que el usuario cumpla requisitos mínimos. | Las actividades se bloquean hasta consumir teoría; la evaluación se bloquea hasta completar actividades mínimas; los estados bloqueado/desbloqueado/completado tienen indicador visual. | RF-66, RF-67, RF-68, RF-69, RF-70, RF-71, RF-72 | Alta |
| US-21 | Como usuario, quiero recibir retroalimentación específica cuando fallo una respuesta. | Si respondo mal, se identifica el concepto asociado, se muestra feedback visual diferenciado y se sugiere volver al contenido si el error persiste. | RF-73, RF-74, RF-75, RF-76, RF-78, RF-80, RNF-10 | Alta |
| US-22 | Como sistema, quiero reformular y reencolar ejercicios fallidos para reforzar aprendizaje. | Cuando hay error, se genera ejercicio reformulado y se reencola al final; el reencolamiento persiste si el usuario sale y regresa. | RF-77, RF-79, RNF-10, RI-10 | Media |
| US-23 | Como institución o docente, quiero que la evaluación reduzca trampas con IA externa. | Durante evaluación se inhabilita copia donde sea viable, se asigna tiempo máximo por pregunta, se monitorea tiempo y se marca no contestada si se agota. | RF-81, RF-82, RF-83, RF-84, RNF-11, RNF-19, RNF-34 | Alta |
| US-24 | Como usuario, quiero que la evaluación se pause si mi conexión es inestable para no ser penalizado injustamente. | Si se detecta conexión inestable, el cronómetro se detiene y se muestra mensaje de evaluación pausada. | RF-85, RF-86, RNF-32 | Media |
| US-25 | Como equipo de desarrollo, quiero documentación y pruebas trazables para demostrar calidad. | API documentada con OpenAPI, pruebas unitarias en servicios críticos, análisis estático y tabla de trazabilidad actualizada. | RNF-35, RNF-37, RNF-39, RNF-40, RI-09, RC-01 | Alta |

## Matriz rápida historia → módulos

| Historia | Mobile | API | DB | IA/Jobs | Pruebas |
|---|---|---|---|---|---|
| US-01 a US-04 | Auth screens, session store | AuthModule | User, Session, PasswordResetToken | No | Auth service tests |
| US-05 a US-08 | Dashboard, route cards, search | LearningRoutesModule | LearningRoute, LessonProgress | No | Dashboard API tests |
| US-09 a US-11 | Source form, upload UI | SourcesModule | StudySource, UploadedFile | Upload/validation jobs | Source validation tests |
| US-12 a US-13 | Route wizard | Draft state | RouteDraft optional | No | Form validation tests |
| US-14 a US-18 | Generation status UI | GenerationModule | GenerationJob, ExtractedChunk | BullMQ + AiProvider | Mock AI tests |
| US-19 a US-22 | Lesson player | LessonsModule, FeedbackModule | Lesson, ContentBlock, Activity, FailedConcept | AiProvider for feedback | Lesson/progress tests |
| US-23 a US-24 | Evaluation UI | EvaluationModule | EvaluationAttempt, QuestionAttempt, AntiAiSignal | Timer/network logic | Evaluation tests |
| US-25 | N/A | Swagger, testing | N/A | N/A | CI/local scripts |
