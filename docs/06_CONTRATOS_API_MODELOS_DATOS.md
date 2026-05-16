# Contratos API y modelos de datos

## Convenciones API

Base URL local sugerida: `http://localhost:3000/api`.

Autenticación: `Authorization: Bearer <accessToken>`.

Todas las respuestas de error deben usar formato consistente:

```json
{
  "error": "VALIDATION_ERROR",
  "message": "El correo electrónico no es válido.",
  "srs": ["RF-02", "RNF-27"],
  "requestId": "uuid"
}
```

## Endpoints mínimos

### Auth

| Método | Ruta | Descripción | SRS |
|---|---|---|---|
| POST | `/auth/register` | Crear cuenta | RF-04, RF-05, RF-06, RF-07 |
| POST | `/auth/login` | Iniciar sesión | RF-01, RF-02, RF-03, RF-08, RF-09, RF-10 |
| POST | `/auth/logout` | Cerrar sesión | RNF-17 |
| POST | `/auth/refresh` | Renovar sesión | RNF-17 |
| POST | `/auth/password-reset/request` | Solicitar recuperación | RF-11 |
| GET | `/auth/me` | Usuario actual | RF-19 |

### Rutas de aprendizaje

| Método | Ruta | Descripción | SRS |
|---|---|---|---|
| GET | `/learning-routes?page=1&pageSize=5&search=` | Listar rutas propias | RF-12, RF-13, RF-14, RF-20 |
| POST | `/learning-routes` | Crear ruta/draft | RF-29, RF-34, RF-36, RF-37 |
| GET | `/learning-routes/:id` | Obtener detalle | RF-18 |
| POST | `/learning-routes/:id/generate` | Generar ruta | RF-42 a RF-59 |
| GET | `/learning-routes/:id/progress` | Obtener progreso | RF-17, RF-60, RF-61 |

### Fuentes

| Método | Ruta | Descripción | SRS |
|---|---|---|---|
| POST | `/learning-routes/:id/sources/files` | Cargar archivo | RF-21, RF-22, RF-27, RF-28, RF-30 |
| POST | `/learning-routes/:id/sources/urls` | Registrar URL | RF-23, RF-24, RF-31, RF-32 |
| GET | `/learning-routes/:id/sources` | Listar fuentes | RF-25, RF-87 |
| DELETE | `/sources/:sourceId` | Eliminar fuente | RF-25 |

### Lecciones y actividades

| Método | Ruta | Descripción | SRS |
|---|---|---|---|
| GET | `/learning-routes/:id/lessons` | Listar lecciones | RF-18, RF-62 |
| GET | `/lessons/:lessonId` | Obtener lección | RF-63, RF-64, RF-65 |
| POST | `/lessons/:lessonId/consume` | Marcar contenido consumido | RF-67, RF-72 |
| POST | `/lessons/:lessonId/complete` | Completar lección | RF-71 |
| POST | `/activities/:activityId/answer` | Responder actividad | RF-73 a RF-80 |

### Evaluación y Anti-IA

| Método | Ruta | Descripción | SRS |
|---|---|---|---|
| POST | `/lessons/:lessonId/evaluations/start` | Iniciar evaluación | RF-66, RF-82 |
| POST | `/evaluations/:attemptId/questions/:questionId/answer` | Responder pregunta | RF-83, RF-84 |
| POST | `/evaluations/:attemptId/network-pause` | Pausar por conexión | RF-85, RF-86 |
| POST | `/evaluations/:attemptId/anti-ai-signals` | Registrar señales Anti-IA | RF-81, RNF-11, RNF-19 |

## Prisma schema sugerido

```prisma
model User {
  id                String   @id @default(uuid())
  email             String   @unique
  passwordHash      String
  failedLoginCount  Int      @default(0)
  lockedUntil       DateTime?
  learningStyle     LearningStyle @default(READ_WRITE)
  createdAt         DateTime @default(now())
  updatedAt         DateTime @updatedAt

  routes            LearningRoute[]
  sessions          Session[]
}

model Session {
  id          String   @id @default(uuid())
  userId      String
  tokenHash   String
  expiresAt   DateTime
  createdAt   DateTime @default(now())
  user        User     @relation(fields: [userId], references: [id], onDelete: Cascade)
}

model LearningRoute {
  id                 String   @id @default(uuid())
  userId             String
  name               String
  objectives         String
  instructions       String
  status             RouteStatus @default(DRAFT)
  totalEstimatedMin  Int      @default(0)
  hasSources         Boolean  @default(false)
  createdAt          DateTime @default(now())
  updatedAt          DateTime @updatedAt

  user               User @relation(fields: [userId], references: [id], onDelete: Cascade)
  sources            StudySource[]
  lessons            Lesson[]
  generationJobs     GenerationJob[]
}

model StudySource {
  id              String @id @default(uuid())
  routeId         String
  type            SourceType
  originalName    String?
  url             String?
  mimeType        String?
  sizeBytes       Int?
  storageKey      String?
  validationStatus SourceValidationStatus @default(PENDING)
  extractedTextStatus ExtractionStatus @default(PENDING)
  createdAt       DateTime @default(now())

  route           LearningRoute @relation(fields: [routeId], references: [id], onDelete: Cascade)
  chunks          ExtractedChunk[]
}

model ExtractedChunk {
  id        String @id @default(uuid())
  sourceId  String
  content   String
  order     Int
  metadata  Json?
  source    StudySource @relation(fields: [sourceId], references: [id], onDelete: Cascade)
}

model Lesson {
  id              String @id @default(uuid())
  routeId         String
  title           String
  description     String
  order           Int
  estimatedMin    Int
  status          LessonStatus @default(LOCKED)

  route           LearningRoute @relation(fields: [routeId], references: [id], onDelete: Cascade)
  contentBlocks   ContentBlock[]
  activities      Activity[]
  progressRecords LessonProgress[]
}

model ContentBlock {
  id        String @id @default(uuid())
  lessonId  String
  type      ContentBlockType
  content   Json
  order     Int
  lesson    Lesson @relation(fields: [lessonId], references: [id], onDelete: Cascade)
}

model Activity {
  id              String @id @default(uuid())
  lessonId         String
  type            ActivityType
  prompt          String
  options         Json?
  correctAnswer   Json?
  conceptTag      String
  order           Int
  isRequeued      Boolean @default(false)
  sourceActivityId String?
  lesson          Lesson @relation(fields: [lessonId], references: [id], onDelete: Cascade)
}

model LessonProgress {
  id                  String @id @default(uuid())
  userId              String
  lessonId            String
  contentConsumed     Boolean @default(false)
  activitiesCompleted Boolean @default(false)
  completedAt         DateTime?
  lesson              Lesson @relation(fields: [lessonId], references: [id], onDelete: Cascade)

  @@unique([userId, lessonId])
}

model FailedConcept {
  id          String @id @default(uuid())
  userId      String
  routeId     String
  lessonId    String
  conceptTag  String
  count       Int @default(1)
  lastFailedAt DateTime @default(now())
}

model EvaluationAttempt {
  id          String @id @default(uuid())
  userId      String
  lessonId    String
  status      EvaluationStatus @default(IN_PROGRESS)
  startedAt   DateTime @default(now())
  completedAt DateTime?
  signals     AntiAiSignal[]
  questions   QuestionAttempt[]
}

model QuestionAttempt {
  id                 String @id @default(uuid())
  attemptId          String
  activityId         String?
  answer             Json?
  responseTimeMs     Int?
  timedOut           Boolean @default(false)
  isCorrect          Boolean?
  createdAt          DateTime @default(now())
}

model AntiAiSignal {
  id          String @id @default(uuid())
  attemptId   String
  type        AntiAiSignalType
  payload     Json
  createdAt   DateTime @default(now())
  attempt     EvaluationAttempt @relation(fields: [attemptId], references: [id], onDelete: Cascade)
}

model GenerationJob {
  id        String @id @default(uuid())
  routeId   String
  status    JobStatus @default(PENDING)
  progress  Int @default(0)
  error     String?
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
  route     LearningRoute @relation(fields: [routeId], references: [id], onDelete: Cascade)
}

enum LearningStyle { VISUAL AUDITORY KINESTHETIC READ_WRITE }
enum RouteStatus { DRAFT PROCESSING READY FAILED }
enum SourceType { FILE WEB_URL YOUTUBE TIKTOK ACADEMIC_EXTERNAL }
enum SourceValidationStatus { PENDING VALID INVALID REJECTED_SECURITY }
enum ExtractionStatus { PENDING EXTRACTED FAILED }
enum LessonStatus { LOCKED UNLOCKED COMPLETED }
enum ContentBlockType { TEXT TABLE CONCEPT_MAP CALLOUT }
enum ActivityType { MULTIPLE_CHOICE TRUE_FALSE SHORT_ANSWER }
enum EvaluationStatus { IN_PROGRESS PAUSED COMPLETED CANCELLED }
enum AntiAiSignalType { COPY_PASTE_BLOCKED RESPONSE_TIME NETWORK_PAUSE AUDIO_STUB KEYSTROKE_STUB }
enum JobStatus { PENDING RUNNING COMPLETED FAILED }
```

## DTOs mínimos

```ts
export type CreateRouteDto = {
  objectives: string;       // min 10 chars, RF-36
  instructions: string;     // required, max 1000 chars, RF-34/RF-37
  withoutSources?: boolean; // RF-29
};

export type RouteCardDto = {
  id: string;
  name: string;
  createdAt: string;
  progressPercent: number;
  totalEstimatedMin: number;
  hasSources: boolean;
  status: 'DRAFT' | 'PROCESSING' | 'READY' | 'FAILED';
};

export type GeneratedRouteSchema = {
  routeName: string;
  lessons: Array<{
    title: string;
    description: string;
    estimatedMin: number;
    contentBlocks: Array<{
      type: 'TEXT' | 'TABLE' | 'CONCEPT_MAP' | 'CALLOUT';
      content: unknown;
    }>;
    activities: Array<{
      type: 'MULTIPLE_CHOICE' | 'TRUE_FALSE' | 'SHORT_ANSWER';
      prompt: string;
      options?: string[];
      correctAnswer: unknown;
      conceptTag: string;
    }>;
  }>;
};
```
