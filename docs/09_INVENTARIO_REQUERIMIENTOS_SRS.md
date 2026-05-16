# Inventario de requerimientos extraído del SRS

Este archivo conserva los IDs originales normalizados para que Codex mantenga trazabilidad.

## RF

| ID | Nombre | Descripción resumida | Dependencias | Origen | Método |
| --- | --- | --- | --- | --- | --- |
| RF-01 | Capturar credenciales de inicio de sesión | El sistema deberá capturar el correo electrónico y la contraseña ingresados por el usuario en los campos obligatorios del formulario de inicio de sesión, antes de solicitar la validación de… | RI-01, RI-09, RNF-16, RNF-17, RC-09 | Usuario General | Entrevista |
| RF-02 | Validar formato de correo electrónico en inicio de sesión | El sistema deberá validar que el correo electrónico ingresado en el formulario de inicio de sesión cumpla con el formato usuario@dominio.extension antes de enviar las credenciales para aute… | RF-01, RI-01, RNF-27 | Usuario General | Análisis de documentos |
| RF-03 | Validar credenciales de inicio de sesión | El sistema deberá validar que el correo electrónico y la contraseña ingresados por el usuario correspondan a una cuenta registrada antes de permitir el acceso al sistema. | RF-01, RF-02, RI-09, RNF-16, RNF-17, RNF-20, RNF-22, RC-08, RC-09 | Usuario General | Análisis de documentos |
| RF-04 | Capturar credenciales para crear cuenta | El sistema deberá capturar el correo electrónico y la contraseña ingresados por el usuario en los campos obligatorios del formulario de creación de cuenta. | RI-01, RI-09, RNF-16, RNF-17, RC-09 | Usuario General | Entrevista |
| RF-05 | Verificar disponibilidad de correo electrónico para crear cuenta | El sistema deberá verificar que el correo electrónico ingresado en el formulario de creación de cuenta no esté asociado a una cuenta registrada antes de continuar con el registro del usuari… | RF-04, RI-09, RNF-16, RNF-22, RC-09 | Usuario General | Entrevista |
| RF-06 | Validar longitud mínima de contraseña | El sistema deberá validar que la contraseña ingresada por el usuario en el formulario de creación de cuenta tenga una longitud mínima de 8 caracteres. | RF-04, RNF-16, RNF-27 | Usuario General | Análisis de documentos |
| RF-07 | Validar complejidad de contraseña | El sistema deberá validar que la contraseña ingresada por el usuario en el formulario de creación de cuenta contenga al menos una letra mayúscula, una letra minúscula, un número y un caráct… | RF-04, RF-06, RNF-16, RNF-27 | Usuario General | Análisis de documentos |
| RF-08 | Bloqueo de cuenta después de 5 intentos | El sistema deberá bloquear la cuenta del usuario después de 5 intentos fallidos consecutivos de inicio de sesión. | RF-01, RF-02, RF-03, RNF-17, RNF-20, RC-08 | Equipo de Desarrollo | Análisis de documentos |
| RF-09 | Mostrar mensaje de credenciales inválidas | El sistema deberá mostrar un mensaje de error cuando la validación de credenciales de inicio de sesión falle por correo electrónico no registrado o contraseña no asociada a la cuenta. | RF-01, RF-02, RF-03, RI-01, RNF-27 | Usuario General | Entrevista |
| RF-10 | Mostrar mensaje de cuenta bloqueada | El sistema deberá mostrar un mensaje de cuenta bloqueada cuando el usuario intente iniciar sesión con una cuenta bloqueada temporalmente por intentos fallidos consecutivos. | RF-08, RF-09, RI-01, RNF-27 | Usuario General | Entrevista |
| RF-11 | Solicitar restablecimiento de contraseña | El sistema deberá permitir que el usuario solicite el restablecimiento de contraseña mediante el ingreso del correo electrónico asociado a una cuenta registrada. | RF-02, RI-01, RI-09, RNF-16, RNF-17, RNF-27, RC-09 | Usuario General | Entrevista |
| RF-12 | Listar rutas de aprendizaje del usuario | El sistema deberá listar en el Dashboard las rutas de aprendizaje asociadas a la cuenta del usuario después de un inicio de sesión exitoso. | RF-03, RI-01, RI-03, RNF-02, RNF-22 | Usuario General | Entrevista |
| RF-13 | Paginar rutas de aprendizaje en grupos de cinco | El sistema deberá mostrar las rutas de aprendizaje del usuario en grupos de cinco tarjetas cuando la cuenta tenga más de cinco rutas asociadas. | RF-12, RI-03, RNF-03, RNF-24 | Usuario General | Encuesta |
| RF-14 | Ordenar rutas de aprendizaje por fecha de creación | El sistema deberá ordenar el listado de rutas de aprendizaje del usuario de forma descendente según la fecha y hora de creación de cada ruta. | RF-12, RI-03, RNF-03 | Usuario General | Entrevista |
| RF-15 | Mostrar fecha de creación de la ruta | El sistema deberá mostrar la fecha de creación en formato día/mes/año en la tarjeta de cada ruta de aprendizaje listada en el Dashboard. | RF-12, RF-14, RI-03, RNF-08 | Usuario General | Entrevista |
| RF-16 | Mostrar nombre de la ruta de aprendizaje | El sistema deberá mostrar el nombre asignado a cada ruta de aprendizaje en la tarjeta correspondiente dentro del Dashboard. | RF-12, RI-03, RNF-08 | Usuario General | Entrevista |
| RF-17 | Mostrar porcentaje de progreso de la ruta | El sistema deberá mostrar el porcentaje de progreso de cada ruta de aprendizaje con base en la cantidad de lecciones completadas por el usuario respecto al total de lecciones de la ruta. | RF-12, RF-16, RI-03, RNF-14, RNF-22 | Usuario General | Encuesta |
| RF-18 | Acceder a las lecciones de una ruta de aprendizaje | El sistema deberá desplegar las lecciones de una ruta de aprendizaje específica cuando el usuario seleccione la tarjeta de la ruta desde el Dashboard. | RF-12, RF-16, RF-17, RI-01, RI-03, RNF-02, RNF-22 | Usuario General | Entrevista |
| RF-19 | Restringir acceso al Dashboard sin sesión activa | El sistema deberá restringir el acceso al Dashboard cuando el usuario no tenga una sesión activa. | RF-03, RF-12, RI-09, RNF-17, RNF-22, RC-09 | Equipo de Desarrollo | Análisis de documentos |
| RF-20 | Filtrar rutas de aprendizaje por nombre | El sistema deberá filtrar el listado de rutas de aprendizaje del usuario con base en coincidencias entre el texto ingresado en la barra de búsqueda y el nombre de las rutas. | RF-12, RF-16, RI-03, RNF-03, RNF-24 | Usuario General | Encuesta |
| RF-21 | Cargar archivos para generar rutas de aprendizaje | El sistema deberá cargar archivos seleccionados por el usuario exclusivamente en los formatos PDF, DOCX, DOC y PPTX para utilizarlos como fuente de estudio en la generación de rutas de apre… | RF-03, RI-01, RI-08, RI-09, RNF-12, RNF-16, RNF-23, RC-02, RC-10 | Usuario General | Entrevista |
| RF-22 | Validar tamaño máximo de archivo cargado | El sistema deberá validar que cada archivo seleccionado por el usuario no exceda un tamaño máximo de 50 MB antes de permitir su carga. | RF-21, RNF-12, RNF-27, RC-05 | Usuario General | Entrevista |
| RF-23 | Registrar enlaces de videos de YouTube y TikTok | El sistema deberá registrar enlaces de videos provenientes de YouTube y TikTok ingresados por el usuario para utilizarlos como fuente de estudio en la generación de rutas de aprendizaje. | RF-03, RI-01, RI-09, RNF-23, RC-10 | Usuario General | Entrevista |
| RF-24 | Registrar URLs de páginas web externas | El sistema deberá registrar URLs de páginas web externas ingresadas por el usuario para utilizarlas como fuente de estudio en la generación de rutas de aprendizaje. | RF-03, RI-01, RI-09, RNF-23, RC-10 | Usuario General | Entrevista |
| RF-25 | Mostrar indicador de ruta sin contenido cargado | El sistema deberá mostrar un indicador visual en la tarjeta de una ruta de aprendizaje cuando la ruta no tenga archivos ni enlaces vinculados como fuentes de estudio. | RF-12, RF-21, RF-23, RF-24, RI-03, RNF-08 | Usuario General | Entrevista |
| RF-26 | Escanear archivos cargados contra malware | El sistema deberá escanear cada archivo cargado por el usuario para detectar malware o scripts maliciosos antes de permitir su procesamiento. | RF-21, RF-22, RNF-16, RNF-18, RNF-21, RC-09, RC-10 | Equipo de Desarrollo | Análisis de documentos |
| RF-27 | Mostrar progreso de carga de archivo | El sistema deberá mostrar el progreso de carga en porcentaje mientras el usuario carga un archivo como fuente de estudio. | RF-21, RF-22, RI-01, RNF-12, RNF-23 | Usuario General | Encuesta |
| RF-28 | Confirmar carga exitosa de archivo | El sistema deberá mostrar un mensaje de confirmación cuando un archivo haya sido cargado al 100% y validado por el sistema. | RF-21, RF-22, RF-26, RF-27, RI-01, RNF-23, RNF-27 | Usuario General | Encuesta |
| RF-29 | Configurar ruta de aprendizaje sin fuentes del usuario | El sistema deberá permitir que el usuario configure una ruta de aprendizaje sin cargar archivos ni enlaces propios, utilizando únicamente los objetivos e instrucciones ingresados por el usu… | RF-21, RF-23, RF-24, RF-34, RF-36, RF-48, RI-06, RNF-18, RC-01, RC-08 | Usuario General | Entrevista |
| RF-30 | Rechazar archivos con extensión inválida | El sistema deberá rechazar automáticamente cualquier archivo cuya extensión no corresponda a PDF, DOCX, DOC o PPTX antes de iniciar su carga. | RF-21, RF-22, RI-01, RNF-16, RNF-27 | Equipo de Desarrollo | Análisis de documentos |
| RF-31 | Verificar duración máxima de videos de YouTube | El sistema deberá verificar que cada video de YouTube ingresado por el usuario no exceda una duración máxima de 120 minutos antes de aceptarlo como fuente de estudio. | RF-23, RF-32, RI-09, RNF-23, RC-05, RC-10 | Equipo de Desarrollo | Análisis de documentos |
| RF-32 | Verificar disponibilidad de enlaces ingresados | El sistema deberá verificar que cada enlace ingresado por el usuario esté disponible y sea accesible antes de aceptarlo como fuente de estudio. | RF-23, RF-24, RI-09, RNF-23, RNF-31 | Equipo de Desarrollo | Análisis de documentos |
| RF-33 | Mostrar tiempo total estimado de la ruta | El sistema deberá mostrar en la tarjeta de cada ruta de aprendizaje el tiempo total estimado para completarla, calculado a partir de la suma de la duración estimada de sus lecciones y expre… | RF-12, RF-16, RF-50, RF-55, RI-03, RNF-08 | Usuario General | Encuesta |
| RF-34 | Capturar instrucciones adicionales para la ruta | El sistema deberá capturar instrucciones adicionales ingresadas por el usuario en un campo de texto con límite máximo de 1000 caracteres durante la configuración de la ruta de aprendizaje. | RF-29, RI-01, RNF-18, RNF-24, RNF-27 | Usuario General | Entrevista |
| RF-35 | Conservar texto ingresado al navegar en la configuración | El sistema deberá conservar el texto ingresado por el usuario en los campos de objetivos e instrucciones cuando el usuario navegue hacia atrás durante la configuración de la ruta de aprendi… | RF-34, RF-40, RI-01, RNF-32 | Usuario General | Entrevista |
| RF-36 | Validar longitud mínima de objetivos de aprendizaje | El sistema deberá validar que el campo de objetivos de aprendizaje no esté vacío y contenga al menos 10 caracteres antes de permitir avanzar a la siguiente etapa de configuración. | RF-29, RI-01, RNF-18, RNF-27 | Usuario General | Entrevista |
| RF-37 | Bloquear generación de ruta sin instrucciones | El sistema deberá bloquear la activación del botón “Generar ruta” hasta que el usuario haya ingresado instrucciones específicas para personalizar su aprendizaje. | RF-34, RF-36, RF-40, RI-01, RNF-27 | Usuario General | Entrevista |
| RF-38 | Mostrar ejemplo de objetivos de aprendizaje | El sistema deberá mostrar un ejemplo de objetivo de aprendizaje dentro del campo de objetivos para guiar al usuario en la redacción durante la configuración de la ruta. | RF-36, RI-01, RNF-29 | Usuario General | Encuesta |
| RF-39 | Mostrar ejemplo de instrucciones adicionales | El sistema deberá mostrar un ejemplo de instrucciones adicionales dentro del campo correspondiente para guiar al usuario en la personalización de su ruta de aprendizaje. | RF-34, RI-01, RNF-29 | Usuario General | Encuesta |
| RF-40 | Almacenar temporalmente objetivos e instrucciones | El sistema deberá almacenar temporalmente los objetivos de aprendizaje y las instrucciones adicionales ingresadas por el usuario durante la configuración de la ruta de aprendizaje. | RF-34, RF-36, RF-37, RNF-32 | Usuario General | Entrevista |
| RF-41 | Mostrar errores en campos obligatorios incompletos | El sistema deberá mostrar un mensaje de error debajo de cada campo obligatorio cuando el usuario intente continuar sin completar los objetivos de aprendizaje o las instrucciones adicionales. | RF-34, RF-36, RF-37, RI-01, RNF-25, RNF-27 | Usuario General | Entrevista |
| RF-42 | Generar contenido y actividades para lectura y escritura | El sistema deberá generar contenido y actividades de preguntas cerradas adaptadas al estilo de aprendizaje de lectura y escritura del usuario durante la creación de la ruta de aprendizaje. | RF-34, RF-36, RF-40, RF-46, RI-06, RNF-01, RNF-18, RNF-31, RC-01, RC-05 | Usuario General | Análisis de documentos |
| RF-43 | Limitar extensión del contenido de lectura | El sistema deberá limitar cada lectura generada a un rango de 800 a 1200 palabras para mantener una duración estimada de lectura de 5 a 7 minutos. | RF-42, RF-46, RF-47, RNF-28 | Equipo de Desarrollo | Análisis de documentos |
| RF-44 | Generar tablas comparativas en la ruta | El sistema deberá generar tablas comparativas dentro de la ruta de aprendizaje cuando el tema requiera contrastar conceptos, características o categorías. | RF-42, RF-43, RF-46, RI-01, RNF-21 | Usuario General | Encuesta |
| RF-45 | Generar mapas conceptuales en la ruta | El sistema deberá generar mapas conceptuales dentro de la ruta de aprendizaje cuando el tema requiera representar relaciones jerárquicas o asociaciones entre conceptos. | RF-42, RF-43, RF-46, RI-01, RNF-21 | Usuario General | Encuesta |
| RF-46 | Extraer contenido de fuentes cargadas | El sistema deberá extraer el contenido de los archivos y enlaces cargados por el usuario para utilizarlo en la generación de la ruta de aprendizaje. | RF-21, RF-23, RF-24, RF-26, RF-32, RI-06, RI-08, RNF-01, RNF-12, RNF-18, RC-01, RC-05 | Equipo de Desarrollo | Análisis de documentos |
| RF-47 | Integrar fuentes, objetivos e instrucciones en la ruta | El sistema deberá integrar las fuentes de estudio, los objetivos de aprendizaje y las instrucciones adicionales del usuario para generar la estructura final de lecciones de la ruta de apren… | RF-29, RF-34, RF-36, RF-40, RF-46, RI-06, RNF-01, RNF-18, RC-01, RC-05 | Equipo de Desarrollo | Análisis de documentos |
| RF-48 | Buscar fuentes académicas externas | El sistema deberá buscar información en repositorios y fuentes académicas externas cuando el usuario configure una ruta de aprendizaje sin proporcionar bibliografía propia. | RF-29, RF-34, RF-36, RF-40, RI-06, RNF-01, RNF-18, RNF-31, RC-01, RC-08, RC-10 | Usuario General | Análisis de documentos |
| RF-49 | Extraer información de fuentes académicas externas | El sistema deberá extraer información de fuentes académicas externas encontradas durante la búsqueda automatizada para utilizarla en la generación del contenido y las actividades de la ruta… | RF-29, RF-48, RI-06, RNF-01, RNF-18, RNF-31, RC-01, RC-05, RC-10 | Equipo de Desarrollo | Análisis de documentos |
| RF-50 | Generar ruta de aprendizaje estructurada | El sistema deberá generar una ruta de aprendizaje compuesta por objetivos, contenido, actividades y evaluación para mantener una secuencia didáctica alineada con la configuración del usuari… | RF-29, RF-34, RF-36, RF-47, RF-49, RI-06, RNF-01, RNF-23, RNF-31, RC-01, RC-05 | Usuario General | Análisis de documentos |
| RF-51 | El sistema deberá ajustar la cantidad de contenidos generados para la ruta de aprendizaje según la profundidad del tema definido por los objetivos del usuario. | El sistema deberá ajustar la cantidad de contenidos generados para la ruta de aprendizaje según la profundidad del tema definido por los objetivos del usuario. | RF-36, RF-47, RF-50, RI-06, RNF-01, RC-05 | Usuario General | Análisis de documentos |
| RF-52 | Ajustar cantidad de actividades por complejidad de objetivos | El sistema deberá ajustar la cantidad de actividades generadas para la ruta de aprendizaje según la complejidad de los objetivos definidos por el usuario. | RF-36, RF-47, RF-50, RI-06, RNF-01 | Usuario General | Análisis de documentos |
| RF-53 | Vincular actividades con un solo contenido | El sistema deberá vincular cada actividad o grupo de actividades con un solo contenido de la ruta de aprendizaje para mantener trazabilidad entre el contenido estudiado y la práctica asigna… | RF-50, RF-51, RF-52, RNF-40 | Equipo de Desarrollo | Análisis de documentos |
| RF-54 | Alinear complejidad de actividades con objetivos | El sistema deberá generar actividades con un nivel de complejidad alineado con los criterios definidos en los objetivos de aprendizaje del usuario. | RF-36, RF-50, RF-52, RF-53, RI-06 | Docente/Instructora | Análisis de documentos |
| RF-55 | Fragmentar contenido en unidades de cinco a siete minutos | El sistema deberá fragmentar el contenido de la ruta de aprendizaje en unidades cuyo consumo estimado se encuentre entre 5 y 7 minutos. | RF-43, RF-46, RF-47, RF-50, RF-51, RNF-28, RC-05 | Usuario General | Análisis de documentos |
| RF-56 | Fragmentar actividades en unidades de cinco a siete minutos | El sistema deberá fragmentar las actividades de la ruta de aprendizaje en unidades cuya completitud estimada se encuentre entre 5 y 7 minutos. | RF-50, RF-52, RF-53, RF-54, RNF-28 | Usuario General | Análisis de documentos |
| RF-57 | Asignar título a cada lección | El sistema deberá asignar un título descriptivo a cada lección generada dentro de la ruta de aprendizaje. | RF-50, RF-51, RF-55, RI-06 | Usuario General | Encuesta |
| RF-58 | Asignar descripción breve a cada lección | El sistema deberá asignar una descripción breve a cada lección generada dentro de la ruta de aprendizaje para resumir el contenido que será estudiado. | RF-50, RF-51, RF-55, RF-57, RI-06 | Usuario General | Encuesta |
| RF-59 | Mostrar datos curiosos durante la generación de la ruta | El sistema deberá mostrar datos curiosos relacionados con el tema de aprendizaje mientras se genera la ruta solicitada por el usuario. | RF-36, RF-47, RF-50, RI-06, RNF-23 | Usuario General | Encuesta |
| RF-60 | Mostrar progreso dentro de la ruta de aprendizaje | El sistema deberá mostrar el porcentaje de progreso de la ruta de aprendizaje con base en las lecciones completadas por el usuario al ingresar a la ruta. | RF-17, RF-18, RF-50, RF-57, RI-03, RNF-14 | Usuario General | Encuesta |
| RF-61 | Mostrar tiempo aproximado de finalización de la ruta | El sistema deberá mostrar el tiempo aproximado de finalización de la ruta de aprendizaje en minutos dentro de la vista de la ruta. | RF-33, RF-50, RF-55, RF-56, RF-60, RI-03 | Usuario General | Encuesta |
| RF-62 | Estructurar vista de ruta en secciones principales | El sistema deberá estructurar la vista de la ruta de aprendizaje en las secciones de objetivos, contenido, actividades y evaluación cuando el usuario acceda a una ruta. | RF-18, RF-50, RF-57, RF-58, RI-01, RI-03, RNF-24, RNF-28 | Usuario General | Entrevista |
| RF-63 | Mostrar objetivos durante la navegación de la ruta | El sistema deberá mostrar los objetivos de aprendizaje en una barra lateral o panel colapsable durante la navegación del usuario dentro de la ruta de aprendizaje. | RF-36, RF-50, RF-62, RI-01, RNF-24, RNF-26, RNF-28 | Usuario General | Encuesta |
| RF-64 | Mostrar contenido de lectura con formato enriquecido | El sistema deberá mostrar contenido de lectura con formato enriquecido, incluyendo negritas, listas, hipervínculos y ecuaciones matemáticas cuando dichos elementos formen parte de la lecció… | RF-42, RF-43, RF-50, RF-62, RI-01, RNF-09, RNF-21, RNF-26 | Usuario General | Encuesta |
| RF-65 | Mostrar actividades con formato enriquecido | El sistema deberá mostrar actividades con formato enriquecido, incluyendo negritas, listas, hipervínculos y ecuaciones matemáticas cuando dichos elementos formen parte de las preguntas o re… | RF-52, RF-53, RF-54, RF-62, RI-01, RNF-09, RNF-21, RNF-26 | Usuario General | Encuesta |
| RF-66 | Bloquear evaluación hasta completar actividades mínimas | El sistema deberá bloquear el acceso al módulo de evaluación hasta que el usuario haya completado al menos el 80% de las actividades de la ruta de aprendizaje. | RF-52, RF-53, RF-54, RF-60, RF-62, RNF-22 | Docente/Instructora | Entrevista |
| RF-67 | Bloquear actividades hasta consumir contenido teórico | El sistema deberá bloquear el acceso a cada actividad práctica hasta que el usuario haya consumido el contenido teórico vinculado a la lección correspondiente. | RF-53, RF-55, RF-56, RF-62, RNF-22 | Usuario General | Entrevista |
| RF-68 | Mostrar lecciones bloqueadas con indicador visual | El sistema deberá mostrar las lecciones bloqueadas mediante un estado visual diferenciado y un icono de candado dentro de la ruta de aprendizaje. | RF-66, RF-67, RF-62, RI-01, RNF-08, RNF-25 | Usuario General | Encuesta |
| RF-69 | Mostrar lecciones desbloqueadas con indicador visual | El sistema deberá mostrar las lecciones desbloqueadas mediante un estado visual diferenciado que permita identificarlas como disponibles para realizarse. | RF-67, RF-68, RF-62, RI-01, RNF-08, RNF-25 | Usuario General | Encuesta |
| RF-70 | Mostrar mensaje informativo en lecciones bloqueadas | El sistema deberá mostrar un mensaje informativo cuando el usuario intente interactuar con una lección bloqueada, indicando el contenido teórico específico que debe completar para desbloque… | RF-66, RF-67, RF-68, RI-01, RNF-27 | Usuario General | Entrevista |
| RF-71 | Mostrar lecciones completadas por el usuario | El sistema deberá mostrar visualmente las lecciones completadas por el usuario para permitirle identificar su avance y retomar la siguiente lección pendiente. | RF-60, RF-62, RF-67, RF-69, RNF-32 | Usuario General | Encuesta |
| RF-72 | Mostrar contenido consumido por el usuario | El sistema deberá mostrar visualmente el contenido teórico que el usuario ya ha consumido para diferenciarlo del contenido pendiente dentro de la ruta de aprendizaje. | RF-55, RF-62, RF-67, RF-71, RNF-32 | Usuario General | Encuesta |
| RF-73 | Identificar concepto asociado a respuesta incorrecta | El sistema deberá identificar el concepto asociado a una respuesta incorrecta del usuario mediante la comparación entre la respuesta seleccionada, la actividad evaluada y el contenido de la… | RF-53, RF-54, RF-56, RF-62, RI-06 | Usuario General | Análisis de documentos |
| RF-74 | Generar retroalimentación sobre respuestas incorrectas | El sistema deberá generar una retroalimentación que explique el razonamiento detrás del error cometido por el usuario en una actividad de la ruta de aprendizaje. | RF-73, RF-53, RF-54, RF-56, RI-02, RI-10, RNF-07, RNF-10, RNF-31, RC-01 | Usuario General | Entrevista |
| RF-75 | Sugerir regreso al contenido por error persistente | El sistema deberá sugerir al usuario regresar al contenido de la lección cuando el mismo error persista después de la segunda reformulación del ejercicio. | RF-73, RF-74, RF-77, RF-80, RI-02, RNF-07 | Usuario General | Entrevista |
| RF-76 | Almacenar conceptos fallidos del usuario | El sistema deberá almacenar los conceptos fallidos del usuario para considerarlos con mayor peso en la evaluación final de la ruta de aprendizaje. | RF-73, RF-74, RF-60, RF-62, RNF-14, RNF-22, RNF-32 | Docente/Instructora | Análisis de documentos |
| RF-77 | Reencolar ejercicio reformulado al final de actividades | El sistema deberá reencolar una versión reformulada del ejercicio fallido al final de la secuencia de actividades actual para que el usuario lo realice después de completar el resto de ejer… | RF-73, RF-74, RF-56, RF-62, RI-10, RNF-10, RNF-31, RNF-32 | Usuario General | Entrevista |
| RF-78 | Mostrar retroalimentación en componente visual diferenciado | El sistema deberá mostrar la retroalimentación de una respuesta incorrecta en un componente visual diferenciado para que el usuario identifique que cometió un error. | RF-73, RF-74, RI-02, RNF-08, RNF-09, RNF-25, RNF-26 | Usuario General | Encuesta |
| RF-79 | Persistir reencolamiento de ejercicios reformulados | El sistema deberá persistir el reencolamiento de ejercicios reformulados cuando el usuario cierre la aplicación o abandone la sesión antes de realizarlos. | RF-77, RF-60, RF-62, RNF-32 | Equipo de Desarrollo | Análisis de documentos |
| RF-80 | Permitir acceso directo al contenido relacionado con el error | El sistema deberá permitir que el usuario acceda directamente a la sección específica del contenido teórico relacionada con el concepto fallido identificado en una actividad. | RF-73, RF-74, RF-75, RF-78, RNF-24 | Usuario General | Entrevista |
| RF-81 | Inhabilitar copia de contenido en evaluación | El sistema deberá inhabilitar la función de copiar dentro del módulo de evaluación para evitar que el usuario extraiga preguntas o respuestas durante la aplicación de la evaluación. | RF-66, RF-62, RI-01, RNF-24, RNF-25, RC-03 | Instituciones Educativas/Empresas | Entrevista |
| RF-82 | Asignar tiempo máximo por pregunta de evaluación | El sistema deberá asignar un tiempo máximo de respuesta a cada pregunta de evaluación con base en la complejidad del objetivo de aprendizaje asociado. | RF-54, RF-66, RF-76, RI-01 | Docente/Instructora | Entrevista |
| RF-83 | Monitorear tiempo de respuesta por pregunta | El sistema deberá monitorear el tiempo de respuesta de cada pregunta de evaluación para controlar que el usuario responda dentro del tiempo máximo asignado. | RF-82, RF-66, RI-01, RNF-11 | Equipo de Desarrollo | Análisis de documentos |
| RF-84 | Marcar pregunta como no contestada por tiempo agotado | El sistema deberá marcar una pregunta de evaluación como “No contestada” cuando el cronómetro alcance el tiempo máximo asignado y el usuario no haya enviado una respuesta. | RF-82, RF-83, RF-66, RNF-32 | Docente/Instructora | Entrevista |
| RF-85 | Detener cronómetro por conexión inestable | El sistema deberá detener el cronómetro de la pregunta actual cuando detecte una conexión inestable o una interrupción de red durante la evaluación. | RF-82, RF-83, RF-84, RNF-23, RNF-32 | Equipo de Desarrollo | Restricción del entorno |
| RF-86 | Mostrar mensaje de evaluación pausada por conexión | El sistema deberá mostrar un mensaje al usuario cuando la evaluación se pause por conexión inestable o interrupción de red, indicando que el progreso registrado no será eliminado. | RF-85, RF-83, RF-84, RI-01, RNF-23, RNF-27, RNF-32 | Usuario General | Entrevista |
| RF-87 | Mostrar indicador de ruta con contenido cargado | El sistema deberá mostrar un indicador visual en la tarjeta de una ruta de aprendizaje cuando la ruta tenga al menos un archivo o enlace vinculado como fuente de estudio. | RF-12, RF-21, RF-23, RF-24, RF-25, RI-03, RNF-08 | Usuario General | Entrevista |

## RNF

| ID | Nombre | Descripción resumida | Dependencias | Origen | Método |
| --- | --- | --- | --- | --- | --- |
| RNF-01 | Tiempo de procesamiento de Ingesta (API de IA) | El sistema deberá procesar y generar la ruta inicial de micro-lecciones a partir de un archivo (hasta 50MB) o un enlace en un tiempo máximo de 15 segundos bajo condiciones normales de carga… |  | Equipo de Desarrollo | Análisis de documentos |
| RNF-02 | Carga inicial de la interfaz web (Core Web Vitals) | El sistema deberá renderizar la vista principal (Dashboard) cumpliendo con las métricas de Core Web Vitals: un LCP (Largest Contentful Paint) menor a 2.5 segundos y un FID (First Input Dela… |  | Equipo de Desarrollo | Análisis de documentos |
| RNF-03 | Eficiencia en el renderizado del DOM para componentes dinámicos | El sistema deberá implementar virtualización o carga diferida (lazy loading) en listas largas (como el historial completo de lecciones o analíticas), y la lógica de detección de la posición… |  | Equipo de Desarrollo | Análisis de documentos |
| RNF-04 | Cifrado de credenciales y contenido | El sistema deberá cifrar las credenciales del usuario y el contenido de los archivos personales subidos (bibliografía) mediante el protocolo HTTPS/TLS 1.3 en tránsito y algoritmos de cifrad… |  | Equipo de Desarrollo | Análisis de documentos |
| RNF-05 | Expiración de sesión y manejo de Tokens | El sistema deberá gestionar la autenticación mediante JSON Web Tokens (JWT) de corta duración almacenados en cookies HttpOnly (para prevenir ataques XSS). El sistema invalidará automáticame… |  | Equipo de Desarrollo | Análisis de documentos |
| RNF-06 | Sanitización y prevención de inyecciones | El sistema deberá sanitizar exhaustivamente todas las entradas del usuario (prompts de configuración, textos extraídos de PDFs) antes de enviarlos a las APIs de IA de terceros para prevenir… |  | Equipo de Desarrollo | Análisis de documentos |
| RNF-07 | Eficiencia en la transición de lecciones | El sistema deberá permitir al usuario navegar entre la actividad de una micro-lección, la ventana de retroalimentación y la reformulación dinámica en no más de 3 interacciones explícitas (c… |  | Usuario General | Encuesta |
| RNF-08 | Consistencia visual, iconografía y estética minimalista | El sistema deberá implementar una arquitectura de estilos estandarizada (basada en clases de utilidad y variables CSS) para garantizar una interfaz moderna y coherente. Deberá utilizar icon… |  | Usuario General | Encuesta |
| RNF-09 | Accesibilidad universal (Estilos VAK) | El sistema deberá cumplir con las pautas de accesibilidad WCAG 2.1 nivel AA. Esto incluye soporte completo para lectores de pantalla mediante etiquetas ARIA (para perfiles auditivos/visuale… |  | Usuario General | Encuesta |
| RNF-10 | Latencia en Reformulación Didáctica (Tutoría Dinámica) | El sistema deberá generar y renderizar una reformulación de la micro-lección y un nuevo enfoque didáctico en un tiempo máximo de 3 segundos a partir del momento en que el usuario envía una… |  | Usuario General | Entrevista |
| RNF-11 | Sobrecarga de procesamiento por monitoreo Anti-IA (Keystrokes) | Los detectores de eventos (event listeners) encargados de capturar la dinámica de tecleo para el módulo Anti-IA deberán operar de forma asíncrona o mediante Web Workers, asegurando que el h… |  | Equipo de Desarrollo | Análisis de documentos |
| RNF-12 | Eficiencia en la transferencia y carga de archivos (Chunking) | Para garantizar la estabilidad en conexiones urbanas inestables (asumido en dependencias), el sistema deberá implementar cargas fragmentadas (chunked uploads o multipart upload) para cualqu… |  | Equipo de Desarrollo | Restricción del entorno |
| RNF-13 | Tiempo de validación de Entrada de Audio (Speech-to-Text) | El proceso de validación biométrica Anti-IA basado en voz no deberá causar cuellos de botella en la evaluación final. El sistema deberá procesar y transcribir el audio enviado con un factor… |  | Instituciones Educativas/Empresas | Entrevista |
| RNF-14 | Eficiencia en la base de datos (Panel Analítico de Inteligencia) | El sistema deberá realizar las consultas de agregación (cálculo de métricas de comprensión, retención y pensamiento crítico) de manera optimizada. La carga del Panel Analítico en el Dashboa… |  | Equipo de Desarrollo | Análisis de documentos |
| RNF-15 | Consumo de memoria en dispositivos móviles (Expo SDK) | Al ejecutarse en su versión nativa móvil (creada mediante React Native/Expo), la aplicación Nivelia deberá realizar una recolección de basura eficiente (Garbage Collection) al destruir pant… |  | Equipo de Desarrollo | Restricción del entorno |
| RNF-16 | Cifrado de datos en reposo y en tránsito | El sistema deberá cifrar todas las comunicaciones entre el cliente web/móvil y el servidor utilizando el protocolo HTTPS/TLS 1.2 o superior. Los datos sensibles almacenados en la base de da… |  | Equipo de Desarrollo | Análisis de documentos |
| RNF-17 | Gestión segura de Sesiones y Tokens | La autenticación del sistema se manejará mediante JSON Web Tokens (JWT). Para prevenir ataques de robo de sesión (Cross-Site Scripting - XSS), los tokens de acceso deberán almacenarse exclu… |  | Equipo de Desarrollo | Análisis de documentos |
| RNF-18 | Protección contra Inyección de Prompts (Prompt Injection) | Al ser un sistema basado en Inteligencia Artificial, Nivelia deberá implementar una capa de sanitización y validación estricta sobre las instrucciones (prompts) ingresadas por el usuario y… |  | Equipo de Desarrollo | Análisis de documentos |
| RNF-19 | Manejo efímero y privacidad de datos biométricos (Anti-IA) | Para cumplir con las normativas de protección de datos (LFPDPPP), los datos recopilados por el módulo Anti-IA (grabaciones de voz y registros crudos de keystroke dynamics) deberán procesars… |  | Instituciones Educativas/Empresas | Análisis de documentos |
| RNF-20 | Limitación de peticiones (Rate Limiting) y Prevención de Fuerza Bruta | El sistema deberá proteger sus endpoints críticos (Inicio de sesión, Registro y Generación de Rutas con IA) implementando políticas de Rate Limiting. Se permitirá un máximo de 5 intentos fa… |  | Equipo de Desarrollo | Análisis de documentos |
| RNF-21 | Sanitización de Salidas (Prevención XSS) | Dado que el sistema renderiza texto enriquecido, ecuaciones y tablas generadas dinámicamente por la IA, el frontend (React/React Native) deberá sanitizar automáticamente todo el contenido H… |  | Equipo de Desarrollo | Análisis de documentos |
| RNF-22 | Aislamiento de recursos entre usuarios (Prevención IDOR) | El sistema deberá asegurar que ningún usuario pueda acceder a las rutas de aprendizaje, métricas analíticas, o archivos (PDFs/URLs) pertenecientes a otro usuario. Todos los recursos deberán… |  | Equipo de Desarrollo | Análisis de documentos |
| RNF-23 | Visibilidad del estado del sistema (Feedback de IA) | Dado que la generación de rutas mediante IA y el análisis Anti-IA requieren tiempo de procesamiento (hasta 15 segundos), el sistema deberá mantener al usuario informado en todo momento sobr… |  | Usuario General | Encuesta |
| RNF-24 | Navegación completa por teclado (Keyboard Navigability) | El sistema web deberá ser 100% operable a través de una interfaz de teclado, sin requerir el uso de un ratón. Esto incluye la navegación mediante la tecla Tab siguiendo un orden lógico (de… |  | Usuario General | Encuesta |
| RNF-25 | Independencia del color para retroalimentación (Daltonismo) | El sistema no deberá depender exclusivamente del color para transmitir información, indicar una acción, solicitar una respuesta o distinguir un elemento visual. En las evaluaciones y retroa… |  | Usuario General | Encuesta |
| RNF-26 | Adaptabilidad tipográfica y visual (Dislexia y Fatiga Visual) | El sistema deberá ofrecer controles de accesibilidad integrados en la interfaz de las lecciones que permitan al usuario: ajustar el tamaño de la fuente (escalable hasta un 200% sin romper e… |  | Usuario General | Encuesta |
| RNF-27 | Prevención de errores y recuperación | El sistema deberá prevenir errores graves del usuario mediante diálogos de confirmación para acciones destructivas (ej. eliminar una ruta de aprendizaje o descartar un progreso no guardado)… |  | Usuario General | Entrevista |
| RNF-28 | Carga Cognitiva y Regla de los 3-5 minutos | Para respetar la metodología de microaprendizaje, la interfaz de las lecciones (UI) deberá ser minimalista y ocultar elementos de navegación secundarios durante el consumo del contenido. El… |  | Usuario General | Análisis de documentos |
| RNF-29 | Curva de aprendizaje y Onboarding interactivo | Siendo una plataforma que introduce un concepto nuevo (generación de rutas adaptativas con VAK y Anti-IA), el sistema deberá proporcionar un recorrido guiado (tour onboarding) de máximo 4 p… |  | Usuario General | Entrevista |
| RNF-30 | Tasa de disponibilidad operativa y SLA (Uptime) | El sistema deberá garantizar una alta disponibilidad con un tiempo de actividad (uptime) del 99.9% anual, lo que equivale a no más de 43.8 minutos de inactividad permitida al mes. Las venta… |  | Equipo de Desarrollo | Restricción del entorno |
| RNF-31 | Tolerancia a fallos de APIs externas (Patrón Circuit Breaker) | El sistema no deberá sufrir caídas totales si los proveedores externos de IA (Procesamiento de Lenguaje Natural o Speech-to-Text) experimentan interrupciones. Se implementará un patrón de d… |  | Equipo de Desarrollo | Análisis de documentos |
| RNF-32 | Resiliencia ante desconexiones del cliente (Offline Tolerance) | El sistema deberá proteger el progreso del estudiante frente a micro-cortes de internet. Si la conexión del usuario se cae mientras está realizando una actividad, evaluación final o graband… |  | Usuario General | Entrevista |
| RNF-33 | Objetivos de Recuperación ante Desastres (RPO y RTO) | En caso de una falla catastrófica en la base de datos principal, el sistema deberá cumplir con un RPO (Recovery Point Objective) de 1 hora (pérdida máxima de datos equivalente a la última h… |  | Equipo de Desarrollo | Restricción del entorno |
| RNF-34 | Fiabilidad y precisión del Módulo Anti-IA (Tasa de Falsos Positivos) | Para asegurar la confiabilidad académica y evitar penalizar injustamente a los usuarios, el algoritmo de validación "Anti-IA" (análisis de keystroke dynamics y coherencia verbal) deberá est… |  | Instituciones Educativas/Empresas | Entrevista |
| RNF-35 | Abstracción de Proveedores de Inteligencia Artificial (Patrón Adaptador) | El diseño del backend deberá implementar una arquitectura modular (ej. Patrón Estrategia o Adaptador) para la integración con los modelos de IA. Esto asegurará que el sistema no esté fuerte… |  | Equipo de Desarrollo | Análisis de documentos |
| RNF-36 | Portabilidad de la Base de Código Móvil (Expo SDK Estricto) | Para garantizar la portabilidad entre plataformas móviles (iOS y Android) manteniendo una única base de código (single-codebase), la aplicación móvil deberá adherirse estrictamente al flujo… |  | Equipo de Desarrollo | Restricción del entorno |
| RNF-37 | Contenedorización e Independencia del Entorno de Despliegue | El backend y los servicios auxiliares del sistema deberán estar completamente contenedorizados utilizando Docker. Esto garantiza que la aplicación sea agnóstica al proveedor de nube (AWS, A… |  | Equipo de Desarrollo | Restricción del entorno |
| RNF-38 | Compatibilidad Multi-Navegador Web y Degradación Elegante | La interfaz web deberá ser funcional en las últimas dos versiones mayores de los motores Chromium (Google Chrome, Microsoft Edge), WebKit (Safari) y Gecko (Firefox). En caso de que un naveg… |  | Equipo de Desarrollo | Restricción del entorno |
| RNF-39 | Documentación Automática de APIs Rest | Todo endpoint del backend consumido por las aplicaciones cliente de Nivelia deberá estar autodocumentado siguiendo el estándar OpenAPI / Swagger. Esto facilitará el mantenimiento, el asegur… |  | Equipo de Desarrollo | Análisis de documentos |
| RNF-40 | Cobertura de Pruebas Unitarias y Análisis Estático | Para asegurar la mantenibilidad a largo plazo y prevenir regresiones durante el desarrollo en equipo, el código base deberá mantener una cobertura mínima de pruebas automatizadas del 75% pa… |  | Equipo de Desarrollo | Análisis de documentos |

## RI

| ID | Nombre | Descripción resumida | Dependencias | Origen | Método |
| --- | --- | --- | --- | --- | --- |
| RI-01 | Estándar visual y Sistema de Diseño | La interfaz de usuario deberá implementarse bajo un enfoque responsivo (Mobile-First) garantizando compatibilidad entre el entorno desktop y dispositivos móviles. El sistema de diseño prior… |  | Usuario General | Entrevista |
| RI-02 | Interfaz de Transiciones y Retroalimentación Didáctica | Las transiciones entre pantallas, modales de error y componentes de retroalimentación de la Tutoría Dinámica deberán incorporar animaciones fluidas basadas en físicas (ej. Framer Motion o R… |  | Usuario General | Entrevista |
| RI-03 | Interfaz del Panel Analítico y Dashboard | El Dashboard presentará las rutas de aprendizaje en un formato de grilla de tarjetas paginadas. Para la navegación extensa o historiales largos, los componentes de retorno rápido (ej. botón… |  | Usuario General | Encuesta |
| RI-06 | Integración con APIs de Procesamiento de Lenguaje Natural (PLN) | El backend se comunicará mediante peticiones HTTP POST con las APIs de IA para enviar los prompts del usuario junto con el texto extraído de la bibliografía. La interfaz de software deberá… |  | Equipo de Desarrollo | Análisis de documentos |
| RI-07 | Integración con APIs de Speech-to-Text | El sistema enviará los flujos de audio capturados en el módulo Anti-IA a esta interfaz de software externa. El backend deberá empaquetar el audio en formatos optimizados (.webm o .mp4) y re… |  | Instituciones Educativas/Empresas | Entrevista |
| RI-08 | Almacenamiento en la Nube y Entorno Móvil | Los archivos proporcionados por el usuario (PDFs, DOCX) interactuarán a través de un SDK en el servidor para su almacenamiento temporal seguro en buckets de la nube antes de ser procesados.… |  | Equipo de Desarrollo | Restricción del entorno |
| RI-09 | Protocolo de Comunicación Cliente-Servidor (Seguridad) | Toda comunicación entre las interfaces web/móviles y los servidores de la API (backend) de Nivelia se establecerá obligatoriamente a través del protocolo HTTPS utilizando TLS 1.2 o superior… |  | Equipo de Desarrollo | Análisis de documentos |
| RI-10 | Protocolo de Comunicación Asíncrona Bidireccional | Para las funcionalidades de Tutoría Dinámica y retroalimentación interactiva en tiempo real (donde la latencia es crítica para la experiencia de aprendizaje), el sistema utilizará conexione… |  | Equipo de Desarrollo | Análisis de documentos |

## RC

| ID | Nombre | Descripción resumida | Dependencias | Origen | Método |
| --- | --- | --- | --- | --- | --- |
| RC-01 | Aislamiento de Servicios de IA (Backend Proxy) | Aislamiento de Servicios de IA (Backend Proxy): La interacción con los servicios de Inteligencia Artificial de terceros (para PLN, segmentación y Speech-to-Text) deberá limitarse al protoco… |  | Equipo de Desarrollo | Restricción del entorno |
| RC-02 | Dependencia de Infraestructura Cloud | Dependencia de Infraestructura Cloud: El despliegue del sistema (SaaS) tiene una dependencia obligatoria de una Plataforma de Infraestructura Cloud escalable (ej. AWS, Google Cloud o Azure)… |  | Equipo de Desarrollo | Restricción del entorno |
| RC-03 | Políticas de Seguridad del Navegador (Sandbox) | Políticas de Seguridad del Navegador (Sandbox): La funcionalidad de validación de autoría (Anti-IA) está condicionada a las políticas de los navegadores web y sistemas operativos para permi… |  | Instituciones Educativas/Empresas | Restricción del entorno |
| RC-04 | Estabilidad del Entorno Móvil (Expo SDK) | Estabilidad del Entorno Móvil (Expo SDK): Para el desarrollo de la aplicación móvil (iOS/Android), el código fuente debe mantenerse anclado obligatoriamente a la versión 54 del SDK de Expo.… |  | Equipo de Desarrollo | Restricción del entorno |
| RC-05 | Límites de Ventana de Contexto (Tokens) | Límites de Ventana de Contexto (Tokens): El procesamiento de documentos extensos (PDFs, transcripciones de YouTube) está limitado físicamente por la "ventana de contexto" (token limit) del… |  | Equipo de Desarrollo | Análisis de documentos |
| RC-06 | Ventana de Tiempo Académica | Ventana de Tiempo Académica: El ciclo de vida del proyecto está estrictamente restringido por el tiempo de entrega y calendario de evaluaciones del semestre académico 2026-1 de la FIAD. Est… |  | Docente/Instructora | Restricción del entorno |
| RC-07 | Horarios de Mantenimiento | Horarios de Mantenimiento: Para cumplir con la Tasa de disponibilidad operativa del 99.9% (RNF-04), las ventanas de mantenimiento, migraciones de base de datos y despliegues a producción de… |  | Equipo de Desarrollo | Restricción del entorno |
| RC-08 | Restricción Presupuestal de APIs (Rate Limiting) | Restricción Presupuestal de APIs (Rate Limiting): Al tratarse de un proyecto desarrollado en un entorno universitario, existe una restricción de presupuesto para el consumo de APIs comercia… |  | Equipo de Desarrollo | Restricción del entorno |
| RC-09 | Cumplimiento de Protección de Datos Personales | Cumplimiento de Protección de Datos Personales: El sistema debe cumplir con la Ley Federal de Protección de Datos Personales en Posesión de los Particulares (LFPDPPP). Esto exige el manejo… |  | Instituciones Educativas/Empresas | Análisis de documentos |
| RC-10 | Propiedad Intelectual y Derechos de Autor (Copyright) | Propiedad Intelectual y Derechos de Autor (Copyright): Nivelia opera como una herramienta de uso justo (Fair Use) para el estudio personal. El sistema tiene prohibido reclamar la propiedad… |  | Usuario General | Análisis de documentos |

## Requerimientos en JSON resumido

```json
[
  {
    "Nombre": "Capturar credenciales de inicio de sesión",
    "Descripción": "El sistema deberá capturar el correo electrónico y la contraseña ingresados por el usuario en los campos obligatorios del formulario de inicio de sesión, antes de solicitar la validación de acceso.",
    "Criterio de aceptación": "Válido:\nDado que el usuario se encuentra en el formulario de inicio de sesión, cuando ingresa un correo electrónico y una contraseña en los campos obligatorios, entonces el sistema deberá capturar ambos datos y habilitar la solicitud de inicio de sesión.\n\nAlterno:\nDado que el usuario se encuentra en el formulario de inicio de sesión y ya ingresó un correo electrónico y una contraseña, cuando modifica cualquiera de los dos campos antes de solicitar el inicio de sesión, entonces el sistema deberá capturar el último valor ingresado en cada campo.\n\nNo válido:\nDado que el usuario se encuentra en el formulario de inicio de sesión, cuando deja vacío el campo de correo electrónico o el campo de contraseña e intenta iniciar sesión, entonces el sistema deberá impedir la solicitud de inicio de sesión y mostrar un mensaje indicando el campo obligatorio faltante.",
    "Dependencias": "RI-01, RI-09, RNF-16, RNF-17, RC-09",
    "ID": "RF-01",
    "Prefix": "RF"
  },
  {
    "Nombre": "Validar formato de correo electrónico en inicio de sesión",
    "Descripción": "El sistema deberá validar que el correo electrónico ingresado en el formulario de inicio de sesión cumpla con el formato usuario@dominio.extension antes de enviar las credenciales para autenticación.",
    "Criterio de aceptación": "Válido:\nDado que el usuario se encuentra en el formulario de inicio de sesión, cuando ingresa un correo electrónico con el formato usuario@dominio.extension , entonces el sistema deberá aceptar el formato del correo electrónico y permitir el envío de las credenciales para autenticación.\n\nAlterno:\nDado que el usuario se encuentra en el formulario de inicio de sesión, cuando ingresa un correo electrónico con caracteres permitidos antes de la arroba y un dominio con extensión válida, entonces el sistema deberá aceptar el formato del correo electrónico y permitir el envío de las credenciales para autenticación.\n\nNo válido:\nDado que el usuario se encuentra en el formulario de inicio de sesión, cuando ingresa un correo electrónico sin arroba, sin dominio o sin extensión, entonces el sistema deberá impedir el envío de las credenciales y mostrar un mensaje indicando que el formato del correo electrónico no es válido.",
    "Dependencias": "RF-01, RI-01, RNF-27",
    "ID": "RF-02",
    "Prefix": "RF"
  },
  {
    "Nombre": "Validar credenciales de inicio de sesión",
    "Descripción": "El sistema deberá validar que el correo electrónico y la contraseña ingresados por el usuario correspondan a una cuenta registrada antes de permitir el acceso al sistema.",
    "Criterio de aceptación": "Válido:\nDado que el usuario ingresa un correo electrónico registrado y una contraseña asociada a esa cuenta, cuando solicita iniciar sesión, entonces el sistema deberá autenticar al usuario y permitir el acceso a su cuenta.\n\nAlterno:\nDado que el usuario ingresa credenciales inválidas y posteriormente corrige el correo electrónico o la contraseña con datos asociados a una cuenta registrada, cuando solicita iniciar sesión nuevamente, entonces el sistema deberá autenticar al usuario y permitir el acceso a su cuenta.\n\nNo válido:\nDado que el usuario ingresa un correo electrónico no registrado o una contraseña no asociada a la cuenta, cuando solicita iniciar sesión, entonces el sistema deberá rechazar el acceso y mostrar un mensaje de error de credenciales inválidas.",
    "Dependencias": "RF-01, RF-02, RI-09, RNF-16, RNF-17, RNF-20, RNF-22, RC-08, RC-09",
    "ID": "RF-03",
    "Prefix": "RF"
  },
  {
    "Nombre": "Capturar credenciales para crear cuenta",
    "Descripción": "El sistema deberá capturar el correo electrónico y la contraseña ingresados por el usuario en los campos obligatorios del formulario de creación de cuenta.",
    "Criterio de aceptación": "Válido:\nDado que el usuario se encuentra en el formulario de creación de cuenta, cuando ingresa un correo electrónico y una contraseña en los campos obligatorios, entonces el sistema deberá capturar ambos datos para iniciar el proceso de registro.\n\nAlterno:\nDado que el usuario se encuentra en el formulario de creación de cuenta y ya ingresó un correo electrónico y una contraseña, cuando modifica cualquiera de los dos campos antes de solicitar la creación de cuenta, entonces el sistema deberá capturar el último valor ingresado en cada campo.\n\nNo válido:\nDado que el usuario se encuentra en el formulario de creación de cuenta, cuando deja vacío el campo de correo electrónico o el campo de contraseña e intenta crear la cuenta, entonces el sistema deberá impedir el envío del formulario y mostrar un mensaje indicando el campo obligatorio faltante.",
    "Dependencias": "RI-01, RI-09, RNF-16, RNF-17, RC-09",
    "ID": "RF-04",
    "Prefix": "RF"
  },
  {
    "Nombre": "Verificar disponibilidad de correo electrónico para crear cuenta",
    "Descripción": "El sistema deberá verificar que el correo electrónico ingresado en el formulario de creación de cuenta no esté asociado a una cuenta registrada antes de continuar con el registro del usuario.",
    "Criterio de aceptación": "Válido:\nDado que el usuario ingresa un correo electrónico que no está asociado a una cuenta registrada, cuando solicita crear una cuenta, entonces el sistema deberá aceptar la disponibilidad del correo electrónico y permitir continuar con el proceso de registro.\n\nAlterno:\nDado que el usuario ingresa un correo electrónico ya registrado y después lo cambia por un correo electrónico no asociado a una cuenta registrada, cuando solicita crear una cuenta nuevamente, entonces el sistema deberá aceptar la disponibilidad del nuevo correo electrónico y permitir continuar con el proceso de registro.\n\nNo válido:\nDado que el usuario ingresa un correo electrónico que ya está asociado a una cuenta registrada, cuando solicita crear una cuenta, entonces el sistema deberá impedir el registro y mostrar un mensaje indicando que el correo electrónico ya está en uso.",
    "Dependencias": "RF-04, RI-09, RNF-16, RNF-22, RC-09",
    "ID": "RF-05",
    "Prefix": "RF"
  },
  {
    "Nombre": "Validar longitud mínima de contraseña",
    "Descripción": "El sistema deberá validar que la contraseña ingresada por el usuario en el formulario de creación de cuenta tenga una longitud mínima de 8 caracteres.",
    "Criterio de aceptación": "Válido:\nDado que el usuario se encuentra en el formulario de creación de cuenta, cuando ingresa una contraseña con 8 o más caracteres, entonces el sistema deberá aceptar la longitud de la contraseña y permitir continuar con el proceso de registro.\n\nAlterno:\nDado que el usuario se encuentra en el formulario de creación de cuenta, cuando ingresa una contraseña con exactamente 8 caracteres, entonces el sistema deberá aceptar la longitud de la contraseña y permitir continuar con el proceso de registro.\n\nNo válido:\nDado que el usuario se encuentra en el formulario de creación de cuenta, cuando ingresa una contraseña con menos de 8 caracteres, entonces el sistema deberá rechazar la contraseña y mostrar un mensaje indicando que la contraseña debe tener al menos 8 caracteres.",
    "Dependencias": "RF-04, RNF-16, RNF-27",
    "ID": "RF-06",
    "Prefix": "RF"
  },
  {
    "Nombre": "Validar complejidad de contraseña",
    "Descripción": "El sistema deberá validar que la contraseña ingresada por el usuario en el formulario de creación de cuenta contenga al menos una letra mayúscula, una letra minúscula, un número y un carácter especial.",
    "Criterio de aceptación": "Válido:\nDado que el usuario se encuentra en el formulario de creación de cuenta, cuando ingresa una contraseña que contiene al menos una letra mayúscula, una letra minúscula, un número y un carácter especial, entonces el sistema deberá aceptar la complejidad de la contraseña y permitir continuar con el proceso de registro.\n\nAlterno:\nDado que el usuario se encuentra en el formulario de creación de cuenta, cuando ingresa una contraseña que cumple la longitud mínima y contiene más de una letra mayúscula, más de una letra minúscula, más de un número o más de un carácter especial, entonces el sistema deberá aceptar la complejidad de la contraseña y permitir continuar con el proceso de registro.\n\nNo válido:\nDado que el usuario se encuentra en el formulario de creación de cuenta, cuando ingresa una contraseña que no contiene al menos una letra mayúscula, una letra minúscula, un número o un carácter especial, entonces el sistema deberá rechazar la contraseña y mostrar un mensaje indicando los criterios de complejidad faltantes.",
    "Dependencias": "RF-04, RF-06, RNF-16, RNF-27",
    "ID": "RF-07",
    "Prefix": "RF"
  },
  {
    "Nombre": "Bloqueo de cuenta después de 5 intentos",
    "Descripción": "El sistema deberá bloquear la cuenta del usuario después de 5 intentos fallidos consecutivos de inicio de sesión.",
    "Criterio de aceptación": "Válido:\nDado que una cuenta registra cinco intentos consecutivos de inicio de sesión fallidos, cuando se registra el quinto intento fallido, entonces el sistema deberá bloquear temporalmente la cuenta durante 15 minutos e impedir nuevos intentos de inicio de sesión durante ese periodo.\n\nAlterno:\nDado que una cuenta fue bloqueada temporalmente por cinco intentos consecutivos de inicio de sesión fallidos, cuando transcurren los 15 minutos de bloqueo, entonces el sistema deberá permitir un nuevo intento de inicio de sesión.\n\nNo válido:\nDado que una cuenta registra menos de cinco intentos consecutivos de inicio de sesión fallidos, cuando el usuario intenta iniciar sesión nuevamente, entonces el sistema no deberá bloquear la cuenta por límite de intentos fallidos.",
    "Dependencias": "RF-01, RF-02, RF-03, RNF-17, RNF-20, RC-08",
    "ID": "RF-08",
    "Prefix": "RF"
  },
  {
    "Nombre": "Mostrar mensaje de credenciales inválidas",
    "Descripción": "El sistema deberá mostrar un mensaje de error cuando la validación de credenciales de inicio de sesión falle por correo electrónico no registrado o contraseña no asociada a la cuenta.",
    "Criterio de aceptación": "Válido:\nDado que el usuario ingresa un correo electrónico no registrado o una contraseña no asociada a la cuenta, cuando solicita iniciar sesión, entonces el sistema deberá mostrar un mensaje de error indicando que las credenciales ingresadas no son válidas.\n\nAlterno:\nDado que el usuario ingresa un correo electrónico registrado con una contraseña incorrecta, cuando solicita iniciar sesión, entonces el sistema deberá mostrar el mismo mensaje de credenciales inválidas sin indicar si el error corresponde al correo electrónico o a la contraseña.\n\nNo válido:\nDado que el usuario ingresa un correo electrónico registrado y la contraseña asociada a la cuenta, cuando solicita iniciar sesión, entonces el sistema no deberá mostrar un mensaje de credenciales inválidas.",
    "Dependencias": "RF-01, RF-02, RF-03, RI-01, RNF-27",
    "ID": "RF-09",
    "Prefix": "RF"
  },
  {
    "Nombre": "Mostrar mensaje de cuenta bloqueada",
    "Descripción": "El sistema deberá mostrar un mensaje de cuenta bloqueada cuando el usuario intente iniciar sesión con una cuenta bloqueada temporalmente por intentos fallidos consecutivos.",
    "Criterio de aceptación": "Válido:\nDado que una cuenta se encuentra bloqueada temporalmente por cinco intentos fallidos consecutivos de inicio de sesión, cuando el usuario intenta iniciar sesión con esa cuenta durante el periodo de bloqueo, entonces el sistema deberá impedir el acceso y mostrar un mensaje indicando que la cuenta está bloqueada temporalmente.\n\nAlterno:\nDado que una cuenta se encuentra bloqueada temporalmente y el usuario ingresa credenciales válidas durante el periodo de bloqueo, cuando solicita iniciar sesión, entonces el sistema deberá impedir el acceso y mostrar un mensaje indicando que la cuenta está bloqueada temporalmente.\n\nNo válido:\nDado que una cuenta no se encuentra bloqueada temporalmente y el usuario ingresa credenciales válidas, cuando solicita iniciar sesión, entonces el sistema no deberá mostrar un mensaje de cuenta bloqueada ni impedir el acceso por bloqueo temporal.",
    "Dependencias": "RF-08, RF-09, RI-01, RNF-27",
    "ID": "RF-10",
    "Prefix": "RF"
  },
  {
    "Nombre": "Solicitar restablecimiento de contraseña",
    "Descripción": "El sistema deberá permitir que el usuario solicite el restablecimiento de contraseña mediante el ingreso del correo electrónico asociado a una cuenta registrada.",
    "Criterio de aceptación": "Válido:\nDado que el usuario ingresa un correo electrónico asociado a una cuenta registrada, cuando solicita el restablecimiento de contraseña desde la opción “¿Olvidaste tu contraseña?”, entonces el sistema deberá enviar un enlace de recuperación al correo electrónico registrado.\n\nAlterno:\nDado que el usuario ya solicitó un enlace de recuperación para un correo electrónico registrado, cuando vuelve a solicitar el restablecimiento de contraseña para el mismo correo electrónico, entonces el sistema deberá enviar un nuevo enlace de recuperación y mantener válido solo el enlace más reciente.\n\nNo válido:\nDado que el usuario ingresa un correo electrónico no asociado a una cuenta registrada, cuando solicita el restablecimiento de contraseña desde la opción “¿Olvidaste tu contraseña?”, entonces el sistema deberá rechazar la solicitud y mostrar un mensaje indicando que el proceso no pudo completarse.",
    "Dependencias": "RF-02, RI-01, RI-09, RNF-16, RNF-17, RNF-27, RC-09",
    "ID": "RF-11",
    "Prefix": "RF"
  },
  {
    "Nombre": "Listar rutas de aprendizaje del usuario",
    "Descripción": "El sistema deberá listar en el Dashboard las rutas de aprendizaje asociadas a la cuenta del usuario después de un inicio de sesión exitoso.",
    "Criterio de aceptación": "Válido:\nDado que el usuario ha iniciado sesión y tiene una o más rutas de aprendizaje asociadas a su cuenta, cuando accede al Dashboard, entonces el sistema deberá mostrar una tarjeta por cada ruta de aprendizaje asociada a la cuenta del usuario.\n\nAlterno:\nDado que el usuario ha iniciado sesión y no tiene rutas de aprendizaje asociadas a su cuenta, cuando accede al Dashboard, entonces el sistema deberá mostrar un estado vacío indicando que no existen rutas de aprendizaje creadas.\n\nNo válido:\nDado que el usuario ha iniciado sesión y tiene una o más rutas de aprendizaje asociadas a su cuenta, cuando accede al Dashboard, entonces el sistema no deberá ocultar rutas asociadas a su cuenta ni mostrar rutas pertenecientes a otros usuarios.",
    "Dependencias": "RF-03, RI-01, RI-03, RNF-02, RNF-22",
    "ID": "RF-12",
    "Prefix": "RF"
  },
  {
    "Nombre": "Paginar rutas de aprendizaje en grupos de cinco",
    "Descripción": "El sistema deberá mostrar las rutas de aprendizaje del usuario en grupos de cinco tarjetas cuando la cuenta tenga más de cinco rutas asociadas.",
    "Criterio de aceptación": "Válido:\nDado que el usuario tiene más de cinco rutas de aprendizaje asociadas a su cuenta, cuando accede al Dashboard, entonces el sistema deberá mostrar inicialmente cinco rutas y permitir acceder al siguiente grupo de rutas mediante un control de paginación.\n\nAlterno:\nDado que el usuario tiene cinco o menos rutas de aprendizaje asociadas a su cuenta, cuando accede al Dashboard, entonces el sistema deberá mostrar todas las rutas disponibles sin mostrar controles de paginación.\n\nNo válido:\nDado que el usuario tiene más de cinco rutas de aprendizaje asociadas a su cuenta, cuando accede al Dashboard, entonces el sistema no deberá mostrar todas las rutas simultáneamente sin un control de paginación.",
    "Dependencias": "RF-12, RI-03, RNF-03, RNF-24",
    "ID": "RF-13",
    "Prefix": "RF"
  },
  {
    "Nombre": "Ordenar rutas de aprendizaje por fecha de creación",
    "Descripción": "El sistema deberá ordenar el listado de rutas de aprendizaje del usuario de forma descendente según la fecha y hora de creación de cada ruta.",
    "Criterio de aceptación": "Válido:\nDado que el usuario tiene dos o más rutas de aprendizaje asociadas a su cuenta, cuando accede al Dashboard, entonces el sistema deberá mostrar en la primera posición la ruta con la fecha y hora de creación más reciente.\n\nAlterno:\nDado que el usuario tiene rutas de aprendizaje creadas en la misma fecha, cuando accede al Dashboard, entonces el sistema deberá ordenar primero la ruta con la hora de creación más reciente.\n\nNo válido:\nDado que el usuario tiene dos o más rutas de aprendizaje asociadas a su cuenta, cuando accede al Dashboard, entonces el sistema no deberá mostrar las rutas en un orden distinto al descendente por fecha y hora de creación.",
    "Dependencias": "RF-12, RI-03, RNF-03",
    "ID": "RF-14",
    "Prefix": "RF"
  },
  {
    "Nombre": "Mostrar fecha de creación de la ruta",
    "Descripción": "El sistema deberá mostrar la fecha de creación en formato día/mes/año en la tarjeta de cada ruta de aprendizaje listada en el Dashboard.",
    "Criterio de aceptación": "Válido:\nDado que el usuario tiene una o más rutas de aprendizaje asociadas a su cuenta, cuando accede al Dashboard, entonces el sistema deberá mostrar la fecha de creación en formato día/mes/año en la tarjeta de cada ruta de aprendizaje.\n\nAlterno:\nDado que el usuario tiene una ruta de aprendizaje creada el mismo día en que accede al Dashboard, cuando visualiza la tarjeta de la ruta, entonces el sistema deberá mostrar la fecha de creación correspondiente en formato día/mes/año.\n\nNo válido:\nDado que el usuario tiene una o más rutas de aprendizaje asociadas a su cuenta, cuando accede al Dashboard, entonces el sistema no deberá mostrar tarjetas de rutas sin fecha de creación.",
    "Dependencias": "RF-12, RF-14, RI-03, RNF-08",
    "ID": "RF-15",
    "Prefix": "RF"
  },
  {
    "Nombre": "Mostrar nombre de la ruta de aprendizaje",
    "Descripción": "El sistema deberá mostrar el nombre asignado a cada ruta de aprendizaje en la tarjeta correspondiente dentro del Dashboard.",
    "Criterio de aceptación": "Válido:\nDado que el usuario tiene una o más rutas de aprendizaje asociadas a su cuenta, cuando accede al Dashboard, entonces el sistema deberá mostrar el nombre asignado en la tarjeta de cada ruta de aprendizaje.\n\nAlterno:\nDado que el usuario tiene una ruta de aprendizaje con un nombre asignado automáticamente por el sistema, cuando accede al Dashboard, entonces el sistema deberá mostrar el nombre automático en la tarjeta correspondiente.\n\nNo válido:\nDado que el usuario tiene una o más rutas de aprendizaje asociadas a su cuenta, cuando accede al Dashboard, entonces el sistema no deberá mostrar tarjetas de rutas sin nombre.",
    "Dependencias": "RF-12, RI-03, RNF-08",
    "ID": "RF-16",
    "Prefix": "RF"
  },
  {
    "Nombre": "Mostrar porcentaje de progreso de la ruta",
    "Descripción": "El sistema deberá mostrar el porcentaje de progreso de cada ruta de aprendizaje con base en la cantidad de lecciones completadas por el usuario respecto al total de lecciones de la ruta.",
    "Criterio de aceptación": "Válido:\nDado que el usuario ha completado 5 de 10 lecciones de una ruta de aprendizaje, cuando accede al Dashboard, entonces el sistema deberá mostrar un progreso de 50% en la tarjeta correspondiente.\n\nAlterno:\nDado que el usuario no ha completado ninguna lección de una ruta de aprendizaje, cuando accede al Dashboard, entonces el sistema deberá mostrar un progreso de 0% en la tarjeta correspondiente.\n\nNo válido:\nDado que el usuario ha completado lecciones de una ruta de aprendizaje, cuando accede al Dashboard, entonces el sistema no deberá mostrar un porcentaje de progreso distinto al cálculo de lecciones completadas entre total de lecciones.",
    "Dependencias": "RF-12, RF-16, RI-03, RNF-14, RNF-22",
    "ID": "RF-17",
    "Prefix": "RF"
  },
  {
    "Nombre": "Acceder a las lecciones de una ruta de aprendizaje",
    "Descripción": "El sistema deberá desplegar las lecciones de una ruta de aprendizaje específica cuando el usuario seleccione la tarjeta de la ruta desde el Dashboard.",
    "Criterio de aceptación": "Válido:\nDado que el usuario se encuentra en el Dashboard y visualiza una ruta de aprendizaje activa, cuando selecciona la tarjeta de esa ruta, entonces el sistema deberá mostrar la vista de lecciones correspondiente a la ruta seleccionada.\n\nAlterno:\nDado que el usuario selecciona una ruta de aprendizaje que ya tiene progreso registrado, cuando se muestra la vista de lecciones, entonces el sistema deberá conservar el avance registrado de esa ruta.\n\nNo válido:\nDado que el usuario selecciona una ruta de aprendizaje desde el Dashboard, cuando el sistema procesa la selección, entonces el sistema no deberá mostrar lecciones pertenecientes a otra ruta de aprendizaje.",
    "Dependencias": "RF-12, RF-16, RF-17, RI-01, RI-03, RNF-02, RNF-22",
    "ID": "RF-18",
    "Prefix": "RF"
  },
  {
    "Nombre": "Restringir acceso al Dashboard sin sesión activa",
    "Descripción": "El sistema deberá restringir el acceso al Dashboard cuando el usuario no tenga una sesión activa.",
    "Criterio de aceptación": "Válido:\nDado que un usuario no tiene una sesión activa, cuando intenta acceder directamente a la URL del Dashboard, entonces el sistema deberá redirigirlo al formulario de inicio de sesión sin mostrar las rutas de aprendizaje.\n\nAlterno:\nDado que la sesión del usuario expira mientras intenta acceder al Dashboard, cuando el sistema detecta la sesión expirada, entonces el sistema deberá redirigirlo al formulario de inicio de sesión sin mostrar información de rutas.\n\nNo válido:\nDado que un usuario no tiene una sesión activa, cuando intenta acceder directamente al Dashboard, entonces el sistema no deberá permitir la visualización de rutas de aprendizaje ni información asociada a una cuenta.",
    "Dependencias": "RF-03, RF-12, RI-09, RNF-17, RNF-22, RC-09",
    "ID": "RF-19",
    "Prefix": "RF"
  },
  {
    "Nombre": "Filtrar rutas de aprendizaje por nombre",
    "Descripción": "El sistema deberá filtrar el listado de rutas de aprendizaje del usuario con base en coincidencias entre el texto ingresado en la barra de búsqueda y el nombre de las rutas.",
    "Criterio de aceptación": "Válido:\nDado que el usuario tiene rutas llamadas “Frontend”, “Base de datos” y “React”, cuando escribe “React” en la barra de búsqueda, entonces el sistema deberá mostrar únicamente las rutas cuyo nombre contenga la palabra “React”.\n\nAlterno:\nDado que el usuario tiene rutas de aprendizaje asociadas a su cuenta, cuando borra el texto ingresado en la barra de búsqueda, entonces el sistema deberá mostrar nuevamente el listado completo de rutas disponibles.\n\nNo válido:\nDado que el usuario escribe una palabra sin coincidencias con los nombres de sus rutas de aprendizaje, cuando el sistema aplica el filtro, entonces el sistema no deberá mostrar rutas que no coincidan con el texto ingresado.",
    "Dependencias": "RF-12, RF-16, RI-03, RNF-03, RNF-24",
    "ID": "RF-20",
    "Prefix": "RF"
  },
  {
    "Nombre": "Cargar archivos para generar rutas de aprendizaje",
    "Descripción": "El sistema deberá cargar archivos seleccionados por el usuario exclusivamente en los formatos PDF, DOCX, DOC y PPTX para utilizarlos como fuente de estudio en la generación de rutas de aprendizaje.",
    "Criterio de aceptación": "Válido:\nDado que el usuario selecciona un archivo con extensión .pdf, .docx, .doc o .pptx, cuando solicita cargar el archivo, entonces el sistema deberá aceptar el archivo para iniciar su validación y procesamiento.\n\nAlterno:\nDado que el usuario selecciona varios archivos con extensiones permitidas, cuando solicita cargarlos, entonces el sistema deberá aceptar cada archivo que cumpla con los formatos PDF, DOCX, DOC o PPTX.\n\nNo válido:\nDado que el usuario selecciona un archivo con una extensión distinta a .pdf, .docx, .doc o .pptx, cuando solicita cargar el archivo, entonces el sistema deberá rechazar la carga y mostrar un mensaje indicando que el formato del archivo no está permitido.",
    "Dependencias": "RF-03, RI-01, RI-08, RI-09, RNF-12, RNF-16, RNF-23, RC-02, RC-10",
    "ID": "RF-21",
    "Prefix": "RF"
  },
  {
    "Nombre": "Validar tamaño máximo de archivo cargado",
    "Descripción": "El sistema deberá validar que cada archivo seleccionado por el usuario no exceda un tamaño máximo de 50 MB antes de permitir su carga.",
    "Criterio de aceptación": "Válido:\nDado que el usuario selecciona un archivo con extensión permitida y tamaño menor o igual a 50 MB, cuando solicita cargar el archivo, entonces el sistema deberá permitir la carga del archivo.\n\nAlterno:\nDado que el usuario selecciona varios archivos con extensiones permitidas y cada archivo tiene un tamaño menor o igual a 50 MB, cuando solicita cargarlos, entonces el sistema deberá permitir la carga de los archivos válidos.\n\nNo válido:\nDado que el usuario selecciona un archivo con tamaño mayor a 50 MB, cuando solicita cargar el archivo, entonces el sistema deberá rechazar la carga y mostrar un mensaje indicando que el archivo supera el tamaño máximo permitido.",
    "Dependencias": "RF-21, RNF-12, RNF-27, RC-05",
    "ID": "RF-22",
    "Prefix": "RF"
  },
  {
    "Nombre": "Registrar enlaces de videos de YouTube y TikTok",
    "Descripción": "El sistema deberá registrar enlaces de videos provenientes de YouTube y TikTok ingresados por el usuario para utilizarlos como fuente de estudio en la generación de rutas de aprendizaje.",
    "Criterio de aceptación": "Válido:\nDado que el usuario ingresa una URL válida de un video de YouTube o TikTok, cuando confirma el enlace en el campo correspondiente, entonces el sistema deberá aceptar el enlace como fuente de estudio para la ruta de aprendizaje.\n\nAlterno:\nDado que el usuario ingresa más de una URL válida de videos de YouTube o TikTok, cuando confirma los enlaces en el campo correspondiente, entonces el sistema deberá aceptar cada enlace válido como fuente de estudio.\n\nNo válido:\nDado que el usuario ingresa una URL que no pertenece a YouTube ni a TikTok, cuando confirma el enlace en el campo correspondiente, entonces el sistema deberá rechazar el enlace y mostrar un mensaje indicando que la plataforma no está permitida.",
    "Dependencias": "RF-03, RI-01, RI-09, RNF-23, RC-10",
    "ID": "RF-23",
    "Prefix": "RF"
  },
  {
    "Nombre": "Registrar URLs de páginas web externas",
    "Descripción": "El sistema deberá registrar URLs de páginas web externas ingresadas por el usuario para utilizarlas como fuente de estudio en la generación de rutas de aprendizaje.",
    "Criterio de aceptación": "Válido:\nDado que el usuario ingresa una URL de una página web accesible, cuando confirma la URL en el campo correspondiente, entonces el sistema deberá aceptar la URL como fuente de estudio para la ruta de aprendizaje.\n\nAlterno:\nDado que el usuario ingresa varias URLs de páginas web accesibles, cuando confirma las URLs en el campo correspondiente, entonces el sistema deberá aceptar cada URL accesible como fuente de estudio.\n\nNo válido:\nDado que el usuario ingresa una URL inaccesible o con formato inválido, cuando confirma la URL en el campo correspondiente, entonces el sistema deberá rechazar la URL y mostrar un mensaje indicando que el enlace no puede ser utilizado.",
    "Dependencias": "RF-03, RI-01, RI-09, RNF-23, RC-10",
    "ID": "RF-24",
    "Prefix": "RF"
  },
  {
    "Nombre": "Mostrar indicador de ruta sin contenido cargado",
    "Descripción": "El sistema deberá mostrar un indicador visual en la tarjeta de una ruta de aprendizaje cuando la ruta no tenga archivos ni enlaces vinculados como fuentes de estudio.",
    "Criterio de aceptación": "Válido:\nDado que el usuario ha creado una ruta de aprendizaje sin archivos ni enlaces vinculados como fuentes de estudio, cuando visualiza la tarjeta de la ruta en el Dashboard, entonces el sistema deberá mostrar un indicador visual de ruta sin contenido cargado.\n\nAlterno:\nDado que el usuario elimina todas las fuentes de estudio vinculadas a una ruta de aprendizaje, cuando visualiza la tarjeta de la ruta en el Dashboard, entonces el sistema deberá mostrar el indicador visual de ruta sin contenido cargado.\n\nNo válido:\nDado que una ruta de aprendizaje tiene al menos un archivo o enlace vinculado como fuente de estudio, cuando el usuario visualiza la tarjeta de la ruta en el Dashboard, entonces el sistema no deberá mostrar el indicador de ruta sin contenido cargado.",
    "Dependencias": "RF-12, RF-21, RF-23, RF-24, RI-03, RNF-08",
    "ID": "RF-25",
    "Prefix": "RF"
  },
  {
    "Nombre": "Escanear archivos cargados contra malware",
    "Descripción": "El sistema deberá escanear cada archivo cargado por el usuario para detectar malware o scripts maliciosos antes de permitir su procesamiento.",
    "Criterio de aceptación": "Válido:\nDado que el usuario carga un archivo sin malware ni scripts maliciosos, cuando el sistema completa el escaneo de seguridad, entonces el sistema deberá permitir que el archivo continúe a la etapa de procesamiento.\n\nAlterno:\nDado que el usuario carga varios archivos sin malware ni scripts maliciosos, cuando el sistema completa el escaneo de seguridad de cada archivo, entonces el sistema deberá permitir que los archivos aprobados continúen a la etapa de procesamiento.\n\nNo válido:\nDado que el usuario carga un archivo con malware o scripts maliciosos, cuando el sistema detecta la amenaza durante el escaneo de seguridad, entonces el sistema deberá bloquear el archivo y mostrar un mensaje indicando que fue rechazado por seguridad.",
    "Dependencias": "RF-21, RF-22, RNF-16, RNF-18, RNF-21, RC-09, RC-10",
    "ID": "RF-26",
    "Prefix": "RF"
  },
  {
    "Nombre": "Mostrar progreso de carga de archivo",
    "Descripción": "El sistema deberá mostrar el progreso de carga en porcentaje mientras el usuario carga un archivo como fuente de estudio.",
    "Criterio de aceptación": "Válido:\nDado que el usuario inicia la carga de un archivo válido, cuando la transferencia del archivo está en curso, entonces el sistema deberá mostrar el porcentaje de progreso de carga hasta llegar al 100%.\n\nAlterno:\nDado que el usuario carga varios archivos válidos, cuando las transferencias están en curso, entonces el sistema deberá mostrar el porcentaje de progreso correspondiente a cada archivo en carga.\n\nNo válido:\nDado que el usuario inicia la carga de un archivo válido, cuando la transferencia del archivo está en curso, entonces el sistema no deberá dejar la interfaz sin indicador de avance de carga.",
    "Dependencias": "RF-21, RF-22, RI-01, RNF-12, RNF-23",
    "ID": "RF-27",
    "Prefix": "RF"
  },
  {
    "Nombre": "Confirmar carga exitosa de archivo",
    "Descripción": "El sistema deberá mostrar un mensaje de confirmación cuando un archivo haya sido cargado al 100% y validado por el sistema.",
    "Criterio de aceptación": "Válido:\nDado que un archivo alcanza el 100% de carga y supera las validaciones del sistema, cuando finaliza el proceso de carga, entonces el sistema deberá mostrar el mensaje “Archivo cargado con éxito”.\n\nAlterno:\nDado que varios archivos alcanzan el 100% de carga y superan las validaciones del sistema, cuando finaliza el proceso de carga de cada archivo, entonces el sistema deberá mostrar una confirmación de carga exitosa para cada archivo aprobado.\n\nNo válido:\nDado que un archivo no ha alcanzado el 100% de carga o no ha superado las validaciones del sistema, cuando el proceso de carga continúa o falla, entonces el sistema no deberá mostrar el mensaje “Archivo cargado con éxito”.",
    "Dependencias": "RF-21, RF-22, RF-26, RF-27, RI-01, RNF-23, RNF-27",
    "ID": "RF-28",
    "Prefix": "RF"
  },
  {
    "Nombre": "Configurar ruta de aprendizaje sin fuentes del usuario",
    "Descripción": "El sistema deberá permitir que el usuario configure una ruta de aprendizaje sin cargar archivos ni enlaces propios, utilizando únicamente los objetivos e instrucciones ingresados por el usuario.",
    "Criterio de aceptación": "Válido:\nDado que el usuario no desea cargar archivos ni enlaces propios, cuando selecciona la opción “Configurar sin fuentes” e ingresa sus objetivos e instrucciones, entonces el sistema deberá permitir continuar con la generación de la ruta de aprendizaje sin fuentes proporcionadas por el usuario.\n\nAlterno:\nDado que el usuario seleccionó la opción “Configurar sin fuentes” y después decide agregar una fuente propia, cuando carga un archivo o registra un enlace válido, entonces el sistema deberá cambiar la configuración de la ruta para incluir las fuentes proporcionadas por el usuario.\n\nNo válido:\nDado que el usuario selecciona la opción “Configurar sin fuentes” pero no ingresa objetivos ni instrucciones, cuando intenta generar la ruta de aprendizaje, entonces el sistema deberá impedir la generación de la ruta.",
    "Dependencias": "RF-21, RF-23, RF-24, RF-34, RF-36, RF-48, RI-06, RNF-18, RC-01, RC-08",
    "ID": "RF-29",
    "Prefix": "RF"
  },
  {
    "Nombre": "Rechazar archivos con extensión inválida",
    "Descripción": "El sistema deberá rechazar automáticamente cualquier archivo cuya extensión no corresponda a PDF, DOCX, DOC o PPTX antes de iniciar su carga.",
    "Criterio de aceptación": "Válido:\nDado que el usuario selecciona un archivo con extensión distinta a .pdf, .docx, .doc o .pptx, cuando intenta cargar el archivo, entonces el sistema deberá rechazar la selección y mostrar un mensaje indicando que el formato no está permitido.\n\nAlterno:\nDado que el usuario selecciona varios archivos y algunos tienen extensión permitida mientras otros tienen extensión inválida, cuando intenta cargarlos, entonces el sistema deberá aceptar solo los archivos con extensión permitida y rechazar los archivos con extensión inválida.\n\nNo válido:\nDado que el usuario selecciona un archivo con extensión inválida, cuando intenta cargar el archivo, entonces el sistema no deberá permitir que el archivo avance al proceso de carga o procesamiento.",
    "Dependencias": "RF-21, RF-22, RI-01, RNF-16, RNF-27",
    "ID": "RF-30",
    "Prefix": "RF"
  },
  {
    "Nombre": "Verificar duración máxima de videos de YouTube",
    "Descripción": "El sistema deberá verificar que cada video de YouTube ingresado por el usuario no exceda una duración máxima de 120 minutos antes de aceptarlo como fuente de estudio.",
    "Criterio de aceptación": "Válido:\nDado que el usuario ingresa una URL de YouTube correspondiente a un video con duración menor o igual a 120 minutos, cuando el sistema valida la duración del video, entonces el sistema deberá aceptar el enlace como fuente de estudio para la ruta de aprendizaje.\n\nAlterno:\nDado que el usuario ingresa varias URLs de YouTube y cada video tiene una duración menor o igual a 120 minutos, cuando el sistema valida la duración de los videos, entonces el sistema deberá aceptar cada enlace válido como fuente de estudio para la ruta de aprendizaje.\n\nNo válido:\nDado que el usuario ingresa una URL de YouTube correspondiente a un video con duración mayor a 120 minutos, cuando el sistema valida la duración del video, entonces el sistema deberá rechazar el enlace y mostrar un mensaje indicando que el video excede el límite de duración permitido.",
    "Dependencias": "RF-23, RF-32, RI-09, RNF-23, RC-05, RC-10",
    "ID": "RF-31",
    "Prefix": "RF"
  },
  {
    "Nombre": "Verificar disponibilidad de enlaces ingresados",
    "Descripción": "El sistema deberá verificar que cada enlace ingresado por el usuario esté disponible y sea accesible antes de aceptarlo como fuente de estudio.",
    "Criterio de aceptación": "Válido:\nDado que el usuario ingresa un enlace disponible y accesible, cuando el sistema realiza la verificación del enlace, entonces el sistema deberá aceptar el enlace como fuente de estudio para la ruta de aprendizaje.\n\nAlterno:\nDado que el usuario ingresa varios enlaces disponibles y accesibles, cuando el sistema realiza la verificación de cada enlace, entonces el sistema deberá aceptar cada enlace disponible como fuente de estudio para la ruta de aprendizaje.\n\nNo válido:\nDado que el usuario ingresa un enlace inexistente, inaccesible o sin acceso público, cuando el sistema realiza la verificación del enlace, entonces el sistema deberá rechazar el enlace y mostrar un mensaje indicando que la URL no está disponible.",
    "Dependencias": "RF-23, RF-24, RI-09, RNF-23, RNF-31",
    "ID": "RF-32",
    "Prefix": "RF"
  },
  {
    "Nombre": "Mostrar tiempo total estimado de la ruta",
    "Descripción": "El sistema deberá mostrar en la tarjeta de cada ruta de aprendizaje el tiempo total estimado para completarla, calculado a partir de la suma de la duración estimada de sus lecciones y expresado en minutos.",
    "Criterio de aceptación": "Válido:\nDado que el sistema ha generado una ruta de aprendizaje con 10 lecciones de 5 minutos cada una, cuando el usuario visualiza la tarjeta de la ruta en el Dashboard, entonces el sistema deberá mostrar el texto “Tiempo estimado: 50 minutos”.\n\nAlterno:\nDado que el sistema ha generado una ruta de aprendizaje con lecciones de distinta duración estimada, cuando el usuario visualiza la tarjeta de la ruta en el Dashboard, entonces el sistema deberá mostrar el tiempo total calculado mediante la suma de la duración estimada de todas las lecciones.\n\nNo válido:\nDado que el sistema ha generado una ruta de aprendizaje con lecciones que tienen duración estimada, cuando el usuario visualiza la tarjeta de la ruta en el Dashboard, entonces el sistema no deberá omitir el tiempo estimado ni mostrar un valor distinto a la suma de la duración estimada de sus lecciones.",
    "Dependencias": "RF-12, RF-16, RF-50, RF-55, RI-03, RNF-08",
    "ID": "RF-33",
    "Prefix": "RF"
  },
  {
    "Nombre": "Capturar instrucciones adicionales para la ruta",
    "Descripción": "El sistema deberá capturar instrucciones adicionales ingresadas por el usuario en un campo de texto con límite máximo de 1000 caracteres durante la configuración de la ruta de aprendizaje.",
    "Criterio de aceptación": "Válido:\nDado que el usuario se encuentra en la configuración de la ruta de aprendizaje, cuando ingresa instrucciones adicionales con una longitud menor o igual a 1000 caracteres, entonces el sistema deberá capturar el texto ingresado y permitir continuar con la configuración.\n\nAlterno:\nDado que el usuario ingresa exactamente 1000 caracteres en el campo de instrucciones adicionales, cuando intenta continuar con la configuración de la ruta, entonces el sistema deberá aceptar el texto ingresado y permitir continuar con la configuración.\n\nNo válido:\nDado que el usuario ingresa más de 1000 caracteres en el campo de instrucciones adicionales, cuando intenta continuar con la configuración de la ruta, entonces el sistema deberá impedir el exceso de caracteres y mostrar un mensaje indicando que el límite máximo permitido es de 1000 caracteres.",
    "Dependencias": "RF-29, RI-01, RNF-18, RNF-24, RNF-27",
    "ID": "RF-34",
    "Prefix": "RF"
  },
  {
    "Nombre": "Conservar texto ingresado al navegar en la configuración",
    "Descripción": "El sistema deberá conservar el texto ingresado por el usuario en los campos de objetivos e instrucciones cuando el usuario navegue hacia atrás durante la configuración de la ruta de aprendizaje.",
    "Criterio de aceptación": "Válido:\nDado que el usuario ingresó texto en los campos de objetivos e instrucciones durante la configuración de una ruta, cuando navega hacia atrás y regresa a la pantalla de configuración, entonces el sistema deberá mostrar el texto previamente ingresado en los campos correspondientes.\n\nAlterno:\nDado que el usuario ingresó texto solo en el campo de instrucciones adicionales, cuando navega hacia atrás y regresa a la pantalla de configuración, entonces el sistema deberá mostrar el texto previamente ingresado en el campo de instrucciones adicionales.\n\nNo válido:\nDado que el usuario ingresó texto en los campos de configuración de la ruta, cuando navega hacia atrás y regresa a la pantalla de configuración, entonces el sistema no deberá borrar el texto ingresado sin confirmación del usuario.",
    "Dependencias": "RF-34, RF-40, RI-01, RNF-32",
    "ID": "RF-35",
    "Prefix": "RF"
  },
  {
    "Nombre": "Validar longitud mínima de objetivos de aprendizaje",
    "Descripción": "El sistema deberá validar que el campo de objetivos de aprendizaje no esté vacío y contenga al menos 10 caracteres antes de permitir avanzar a la siguiente etapa de configuración.",
    "Criterio de aceptación": "Válido:\nDado que el usuario ingresa un objetivo de aprendizaje con 10 o más caracteres, cuando intenta avanzar a la siguiente etapa de configuración, entonces el sistema deberá permitir el avance.\n\nAlterno:\nDado que el usuario ingresa un objetivo de aprendizaje con exactamente 10 caracteres, cuando intenta avanzar a la siguiente etapa de configuración, entonces el sistema deberá permitir el avance.\n\nNo válido:\nDado que el usuario deja vacío el campo de objetivos de aprendizaje o ingresa menos de 10 caracteres, cuando intenta avanzar a la siguiente etapa de configuración, entonces el sistema deberá impedir el avance y mostrar un mensaje indicando que el objetivo debe contener al menos 10 caracteres.",
    "Dependencias": "RF-29, RI-01, RNF-18, RNF-27",
    "ID": "RF-36",
    "Prefix": "RF"
  },
  {
    "Nombre": "Bloquear generación de ruta sin instrucciones",
    "Descripción": "El sistema deberá bloquear la activación del botón “Generar ruta” hasta que el usuario haya ingresado instrucciones específicas para personalizar su aprendizaje.",
    "Criterio de aceptación": "Válido:\nDado que el usuario ingresó instrucciones específicas en el campo correspondiente, cuando completa los datos requeridos para la configuración de la ruta, entonces el sistema deberá habilitar el botón “Generar ruta”.\n\nAlterno:\nDado que el usuario ingresó instrucciones específicas y después las modifica sin dejar el campo vacío, cuando completa los datos requeridos para la configuración de la ruta, entonces el sistema deberá mantener habilitado el botón “Generar ruta”.\n\nNo válido:\nDado que el usuario no ha ingresado instrucciones específicas en el campo correspondiente, cuando intenta generar la ruta de aprendizaje, entonces el sistema deberá mantener bloqueado el botón “Generar ruta”.",
    "Dependencias": "RF-34, RF-36, RF-40, RI-01, RNF-27",
    "ID": "RF-37",
    "Prefix": "RF"
  },
  {
    "Nombre": "Mostrar ejemplo de objetivos de aprendizaje",
    "Descripción": "El sistema deberá mostrar un ejemplo de objetivo de aprendizaje dentro del campo de objetivos para guiar al usuario en la redacción durante la configuración de la ruta.",
    "Criterio de aceptación": "Válido:\nDado que el usuario visualiza el campo de objetivos de aprendizaje vacío, cuando accede a la pantalla de configuración de la ruta, entonces el sistema deberá mostrar un ejemplo de objetivo dentro del campo.\n\nAlterno:\nDado que el usuario comienza a escribir en el campo de objetivos de aprendizaje, cuando el campo deja de estar vacío, entonces el sistema deberá ocultar el ejemplo y conservar únicamente el texto ingresado por el usuario.\n\nNo válido:\nDado que el usuario visualiza el campo de objetivos de aprendizaje vacío, cuando accede a la pantalla de configuración de la ruta, entonces el sistema no deberá mostrar el campo sin una guía de redacción si el ejemplo está configurado como ayuda visible.",
    "Dependencias": "RF-36, RI-01, RNF-29",
    "ID": "RF-38",
    "Prefix": "RF"
  },
  {
    "Nombre": "Mostrar ejemplo de instrucciones adicionales",
    "Descripción": "El sistema deberá mostrar un ejemplo de instrucciones adicionales dentro del campo correspondiente para guiar al usuario en la personalización de su ruta de aprendizaje.",
    "Criterio de aceptación": "Válido:\nDado que el usuario visualiza el campo de instrucciones adicionales vacío, cuando accede a la pantalla de configuración de la ruta, entonces el sistema deberá mostrar un ejemplo de instrucción dentro del campo.\n\nAlterno:\nDado que el usuario comienza a escribir en el campo de instrucciones adicionales, cuando el campo deja de estar vacío, entonces el sistema deberá ocultar el ejemplo y conservar únicamente el texto ingresado por el usuario.\n\nNo válido:\nDado que el usuario visualiza el campo de instrucciones adicionales vacío, cuando accede a la pantalla de configuración de la ruta, entonces el sistema no deberá mostrar el campo sin una guía de redacción si el ejemplo está configurado como ayuda visible.",
    "Dependencias": "RF-34, RI-01, RNF-29",
    "ID": "RF-39",
    "Prefix": "RF"
  },
  {
    "Nombre": "Almacenar temporalmente objetivos e instrucciones",
    "Descripción": "El sistema deberá almacenar temporalmente los objetivos de aprendizaje y las instrucciones adicionales ingresadas por el usuario durante la configuración de la ruta de aprendizaje.",
    "Criterio de aceptación": "Válido:\nDado que el usuario ingresó objetivos de aprendizaje e instrucciones adicionales durante la configuración de una ruta, cuando avanza a otra etapa de configuración, entonces el sistema deberá conservar temporalmente ambos valores.\n\nAlterno:\nDado que el usuario modifica los objetivos de aprendizaje o las instrucciones adicionales antes de generar la ruta, cuando avanza a otra etapa de configuración, entonces el sistema deberá conservar temporalmente la versión más reciente de los campos modificados.\n\nNo válido:\nDado que el usuario ingresó objetivos de aprendizaje e instrucciones adicionales durante la configuración de una ruta, cuando avanza a otra etapa y regresa a la configuración, entonces el sistema no deberá perder los valores ingresados durante la misma sesión de configuración.",
    "Dependencias": "RF-34, RF-36, RF-37, RNF-32",
    "ID": "RF-40",
    "Prefix": "RF"
  },
  {
    "Nombre": "Mostrar errores en campos obligatorios incompletos",
    "Descripción": "El sistema deberá mostrar un mensaje de error debajo de cada campo obligatorio cuando el usuario intente continuar sin completar los objetivos de aprendizaje o las instrucciones adicionales.",
    "Criterio de aceptación": "Válido:\nDado que el usuario deja vacío el campo de objetivos de aprendizaje o el campo de instrucciones adicionales, cuando intenta continuar con la configuración de la ruta, entonces el sistema deberá mostrar un mensaje de error debajo de cada campo obligatorio incompleto.\n\nAlterno:\nDado que el usuario dejó incompleto un campo obligatorio y después ingresa un valor válido, cuando intenta continuar nuevamente, entonces el sistema deberá retirar el mensaje de error del campo corregido y permitir continuar si todos los campos obligatorios cumplen sus validaciones.\n\nNo válido:\nDado que el usuario deja vacío el campo de objetivos de aprendizaje o el campo de instrucciones adicionales, cuando intenta continuar con la configuración de la ruta, entonces el sistema no deberá permitir el avance sin mostrar el mensaje de error correspondiente.",
    "Dependencias": "RF-34, RF-36, RF-37, RI-01, RNF-25, RNF-27",
    "ID": "RF-41",
    "Prefix": "RF"
  },
  {
    "Nombre": "Generar contenido y actividades para lectura y escritura",
    "Descripción": "El sistema deberá generar contenido y actividades de preguntas cerradas adaptadas al estilo de aprendizaje de lectura y escritura del usuario durante la creación de la ruta de aprendizaje.",
    "Criterio de aceptación": "Válido:\nDado que el usuario tiene configurado el estilo de aprendizaje de lectura y escritura, cuando el sistema genera la ruta de aprendizaje, entonces el sistema deberá crear contenido textual y actividades de preguntas cerradas alineadas con ese estilo.\n\nAlterno:\nDado que el usuario tiene configurado el estilo de aprendizaje de lectura y escritura y proporciona fuentes de estudio propias, cuando el sistema genera la ruta de aprendizaje, entonces el sistema deberá crear contenido textual y actividades de preguntas cerradas usando la información extraída de las fuentes proporcionadas.\n\nNo válido:\nDado que el usuario tiene configurado el estilo de aprendizaje de lectura y escritura, cuando el sistema genera la ruta de aprendizaje, entonces el sistema no deberá generar únicamente contenido auditivo o kinestésico sin contenido textual asociado.",
    "Dependencias": "RF-34, RF-36, RF-40, RF-46, RI-06, RNF-01, RNF-18, RNF-31, RC-01, RC-05",
    "ID": "RF-42",
    "Prefix": "RF"
  },
  {
    "Nombre": "Limitar extensión del contenido de lectura",
    "Descripción": "El sistema deberá limitar cada lectura generada a un rango de 800 a 1200 palabras para mantener una duración estimada de lectura de 5 a 7 minutos.",
    "Criterio de aceptación": "Válido:\nDado que el sistema genera una lectura para una lección de la ruta de aprendizaje, cuando produce el contenido textual, entonces el sistema deberá generar una lectura con una extensión entre 800 y 1200 palabras.\n\nAlterno:\nDado que el contenido fuente de una lección es menor a 800 palabras y no permite ampliar la explicación sin agregar información externa, cuando el sistema genera la lectura, entonces el sistema deberá conservar la fidelidad del contenido fuente e indicar que la lectura contiene menos de 800 palabras por limitación del material disponible.\n\nNo válido:\nDado que el sistema genera una lectura para una lección de la ruta de aprendizaje, cuando produce el contenido textual, entonces el sistema no deberá generar una lectura mayor a 1200 palabras.",
    "Dependencias": "RF-42, RF-46, RF-47, RNF-28",
    "ID": "RF-43",
    "Prefix": "RF"
  },
  {
    "Nombre": "Generar tablas comparativas en la ruta",
    "Descripción": "El sistema deberá generar tablas comparativas dentro de la ruta de aprendizaje cuando el tema requiera contrastar conceptos, características o categorías.",
    "Criterio de aceptación": "Válido:\nDado que una lección contiene conceptos que pueden compararse por características o categorías, cuando el sistema genera el contenido de la ruta, entonces el sistema deberá incluir una tabla comparativa con los conceptos y criterios de comparación correspondientes.\n\nAlterno:\nDado que una lección no contiene conceptos comparables por características o categorías, cuando el sistema genera el contenido de la ruta, entonces el sistema deberá omitir la tabla comparativa y presentar el contenido en formato textual.\n\nNo válido:\nDado que una lección contiene conceptos que requieren comparación directa, cuando el sistema genera el contenido de la ruta, entonces el sistema no deberá omitir la tabla comparativa si esta es necesaria para representar la relación entre los conceptos.",
    "Dependencias": "RF-42, RF-43, RF-46, RI-01, RNF-21",
    "ID": "RF-44",
    "Prefix": "RF"
  },
  {
    "Nombre": "Generar mapas conceptuales en la ruta",
    "Descripción": "El sistema deberá generar mapas conceptuales dentro de la ruta de aprendizaje cuando el tema requiera representar relaciones jerárquicas o asociaciones entre conceptos.",
    "Criterio de aceptación": "Válido:\nDado que una lección contiene conceptos relacionados jerárquicamente o asociados entre sí, cuando el sistema genera el contenido de la ruta, entonces el sistema deberá incluir un mapa conceptual que represente las relaciones entre esos conceptos.\n\nAlterno:\nDado que una lección no contiene relaciones conceptuales suficientes para construir un mapa conceptual, cuando el sistema genera el contenido de la ruta, entonces el sistema deberá omitir el mapa conceptual y presentar el contenido en otro formato compatible con la lección.\n\nNo válido:\nDado que una lección contiene relaciones jerárquicas o asociaciones entre conceptos, cuando el sistema genera el contenido de la ruta, entonces el sistema no deberá representar esos conceptos como elementos aislados si se requiere mostrar su relación.",
    "Dependencias": "RF-42, RF-43, RF-46, RI-01, RNF-21",
    "ID": "RF-45",
    "Prefix": "RF"
  },
  {
    "Nombre": "Extraer contenido de fuentes cargadas",
    "Descripción": "El sistema deberá extraer el contenido de los archivos y enlaces cargados por el usuario para utilizarlo en la generación de la ruta de aprendizaje.",
    "Criterio de aceptación": "Válido:\nDado que el usuario cargó archivos o enlaces válidos como fuentes de estudio, cuando el sistema inicia el procesamiento de las fuentes, entonces el sistema deberá extraer el contenido disponible para utilizarlo en la generación de la ruta de aprendizaje.\n\nAlterno:\nDado que el usuario cargó más de una fuente válida, cuando el sistema inicia el procesamiento de las fuentes, entonces el sistema deberá extraer el contenido disponible de cada fuente válida.\n\nNo válido:\nDado que el usuario cargó archivos o enlaces válidos como fuentes de estudio, cuando el sistema inicia el procesamiento de las fuentes, entonces el sistema no deberá generar la ruta sin intentar extraer el contenido de las fuentes proporcionadas.",
    "Dependencias": "RF-21, RF-23, RF-24, RF-26, RF-32, RI-06, RI-08, RNF-01, RNF-12, RNF-18, RC-01, RC-05",
    "ID": "RF-46",
    "Prefix": "RF"
  },
  {
    "Nombre": "Integrar fuentes, objetivos e instrucciones en la ruta",
    "Descripción": "El sistema deberá integrar las fuentes de estudio, los objetivos de aprendizaje y las instrucciones adicionales del usuario para generar la estructura final de lecciones de la ruta de aprendizaje.",
    "Criterio de aceptación": "Válido:\nDado que el usuario proporcionó fuentes de estudio válidas, objetivos de aprendizaje e instrucciones adicionales, cuando el sistema genera la ruta de aprendizaje, entonces el sistema deberá construir la estructura de lecciones usando esos tres elementos.\n\nAlterno:\nDado que el usuario seleccionó la opción “Configurar sin fuentes” y proporcionó objetivos de aprendizaje e instrucciones adicionales, cuando el sistema genera la ruta de aprendizaje, entonces el sistema deberá construir la estructura de lecciones usando los objetivos e instrucciones como base principal.\n\nNo válido:\nDado que el usuario proporcionó fuentes de estudio, objetivos de aprendizaje e instrucciones adicionales, cuando el sistema genera la ruta de aprendizaje, entonces el sistema no deberá ignorar los objetivos ni las instrucciones ingresadas por el usuario.",
    "Dependencias": "RF-29, RF-34, RF-36, RF-40, RF-46, RI-06, RNF-01, RNF-18, RC-01, RC-05",
    "ID": "RF-47",
    "Prefix": "RF"
  },
  {
    "Nombre": "Buscar fuentes académicas externas",
    "Descripción": "El sistema deberá buscar información en repositorios y fuentes académicas externas cuando el usuario configure una ruta de aprendizaje sin proporcionar bibliografía propia.",
    "Criterio de aceptación": "Válido:\nDado que el usuario selecciona la opción “Configurar sin fuentes” e ingresa objetivos de aprendizaje e instrucciones adicionales, cuando solicita generar la ruta de aprendizaje, entonces el sistema deberá buscar información en repositorios y fuentes académicas externas relacionadas con el tema solicitado.\n\nAlterno:\nDado que el usuario selecciona la opción “Configurar sin fuentes” y el sistema encuentra varias fuentes académicas relacionadas con el tema solicitado, cuando genera la ruta de aprendizaje, entonces el sistema deberá utilizar las fuentes encontradas para estructurar el contenido de la ruta.\n\nNo válido:\nDado que el usuario selecciona la opción “Configurar sin fuentes” e ingresa objetivos de aprendizaje e instrucciones adicionales, cuando solicita generar la ruta de aprendizaje, entonces el sistema no deberá generar contenido sin realizar la búsqueda de fuentes externas.",
    "Dependencias": "RF-29, RF-34, RF-36, RF-40, RI-06, RNF-01, RNF-18, RNF-31, RC-01, RC-08, RC-10",
    "ID": "RF-48",
    "Prefix": "RF"
  },
  {
    "Nombre": "Extraer información de fuentes académicas externas",
    "Descripción": "El sistema deberá extraer información de fuentes académicas externas encontradas durante la búsqueda automatizada para utilizarla en la generación del contenido y las actividades de la ruta de aprendizaje.",
    "Criterio de aceptación": "Válido:\nDado que el sistema encontró fuentes académicas externas relacionadas con los objetivos de aprendizaje del usuario, cuando inicia la generación de la ruta, entonces el sistema deberá extraer la información relevante de dichas fuentes para generar contenido y actividades.\n\nAlterno:\nDado que el sistema encontró más de una fuente académica externa relacionada con el tema solicitado, cuando inicia la generación de la ruta, entonces el sistema deberá extraer información de las fuentes disponibles y utilizarla para estructurar el contenido de aprendizaje.\n\nNo válido:\nDado que el sistema encontró fuentes académicas externas relacionadas con el tema solicitado, cuando genera la ruta de aprendizaje, entonces el sistema no deberá ignorar la información extraída de dichas fuentes.",
    "Dependencias": "RF-29, RF-48, RI-06, RNF-01, RNF-18, RNF-31, RC-01, RC-05, RC-10",
    "ID": "RF-49",
    "Prefix": "RF"
  },
  {
    "Nombre": "Generar ruta de aprendizaje estructurada",
    "Descripción": "El sistema deberá generar una ruta de aprendizaje compuesta por objetivos, contenido, actividades y evaluación para mantener una secuencia didáctica alineada con la configuración del usuario.",
    "Criterio de aceptación": "Válido:\nDado que el usuario completó la configuración de la ruta con objetivos, instrucciones y fuentes de estudio válidas, cuando solicita generar la ruta de aprendizaje, entonces el sistema deberá crear una estructura compuesta por objetivos, contenido, actividades y evaluación.\n\nAlterno:\nDado que el usuario completó la configuración de la ruta sin fuentes propias y con objetivos e instrucciones válidas, cuando solicita generar la ruta de aprendizaje, entonces el sistema deberá crear una estructura compuesta por objetivos, contenido, actividades y evaluación usando fuentes externas disponibles.\n\nNo válido:\nDado que el usuario solicita generar una ruta de aprendizaje, cuando el sistema crea la ruta, entonces el sistema no deberá omitir objetivos, contenido, actividades o evaluación dentro de la estructura generada.",
    "Dependencias": "RF-29, RF-34, RF-36, RF-47, RF-49, RI-06, RNF-01, RNF-23, RNF-31, RC-01, RC-05",
    "ID": "RF-50",
    "Prefix": "RF"
  },
  {
    "Nombre": "El sistema deberá ajustar la cantidad de contenidos generados para la ruta de aprendizaje según la profundidad del tema definido por los objetivos del usuario.",
    "Descripción": "El sistema deberá ajustar la cantidad de contenidos generados para la ruta de aprendizaje según la profundidad del tema definido por los objetivos del usuario.",
    "Criterio de aceptación": "Válido:\nDado que el usuario define objetivos de aprendizaje con un tema de alta profundidad, cuando el sistema genera la ruta de aprendizaje, entonces el sistema deberá crear una cantidad de contenidos suficiente para cubrir los conceptos principales del tema.\n\nAlterno:\nDado que el usuario define objetivos de aprendizaje con un tema de baja profundidad, cuando el sistema genera la ruta de aprendizaje, entonces el sistema deberá crear una cantidad menor de contenidos sin agregar temas fuera del alcance definido.\n\nNo válido:\nDado que el usuario define objetivos de aprendizaje con una profundidad específica, cuando el sistema genera la ruta de aprendizaje, entonces el sistema no deberá crear una cantidad de contenidos que omita conceptos necesarios o agregue temas fuera del alcance del objetivo.",
    "Dependencias": "RF-36, RF-47, RF-50, RI-06, RNF-01, RC-05",
    "ID": "RF-51",
    "Prefix": "RF"
  },
  {
    "Nombre": "Ajustar cantidad d
```

> Nota: El JSON se truncó de forma preventiva si excedía tamaño cómodo para contexto. La tabla superior conserva todos los IDs y nombres.
