CREATE EXTENSION IF NOT EXISTS "pgcrypto";

CREATE TYPE "RouteStatus" AS ENUM ('DRAFT', 'PROCESSING', 'READY', 'FAILED');
CREATE TYPE "SourceType" AS ENUM ('FILE', 'WEB_URL', 'YOUTUBE', 'TIKTOK');
CREATE TYPE "SourceValidationStatus" AS ENUM ('VALID', 'INVALID', 'REJECTED_SECURITY');
CREATE TYPE "ExtractionStatus" AS ENUM ('PENDING', 'EXTRACTED', 'FAILED');
CREATE TYPE "AssessmentType" AS ENUM ('SHORT_ANSWER', 'TRUE_FALSE');
CREATE TYPE "AiLogStatus" AS ENUM ('SUCCESS', 'FAILED');

CREATE TABLE "User" (
  "id" TEXT NOT NULL,
  "email" TEXT NOT NULL,
  "passwordHash" TEXT NOT NULL,
  "failedLoginCount" INTEGER NOT NULL DEFAULT 0,
  "lockedUntil" TIMESTAMP(3),
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "LearningRoute" (
  "id" TEXT NOT NULL,
  "userId" TEXT NOT NULL,
  "name" TEXT NOT NULL,
  "objectives" TEXT NOT NULL,
  "instructions" TEXT NOT NULL,
  "status" "RouteStatus" NOT NULL DEFAULT 'DRAFT',
  "totalEstimatedMin" INTEGER NOT NULL DEFAULT 0,
  "hasSources" BOOLEAN NOT NULL DEFAULT false,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "LearningRoute_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "LearningSource" (
  "id" TEXT NOT NULL,
  "routeId" TEXT NOT NULL,
  "type" "SourceType" NOT NULL,
  "originalName" TEXT,
  "url" TEXT,
  "mimeType" TEXT,
  "sizeBytes" INTEGER,
  "validationStatus" "SourceValidationStatus" NOT NULL DEFAULT 'VALID',
  "extractionStatus" "ExtractionStatus" NOT NULL DEFAULT 'EXTRACTED',
  "extractedSummary" TEXT,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "LearningSource_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "Lesson" (
  "id" TEXT NOT NULL,
  "routeId" TEXT NOT NULL,
  "title" TEXT NOT NULL,
  "objective" TEXT NOT NULL,
  "content" TEXT NOT NULL,
  "estimatedMin" INTEGER NOT NULL,
  "order" INTEGER NOT NULL,
  "activity" TEXT NOT NULL,
  "question" TEXT NOT NULL,
  "expectedAnswer" TEXT NOT NULL,
  "conceptTag" TEXT NOT NULL,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "Lesson_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "LessonProgress" (
  "id" TEXT NOT NULL,
  "userId" TEXT NOT NULL,
  "lessonId" TEXT NOT NULL,
  "completedAt" TIMESTAMP(3),
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "LessonProgress_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "Assessment" (
  "id" TEXT NOT NULL,
  "lessonId" TEXT NOT NULL,
  "question" TEXT NOT NULL,
  "expectedAnswer" TEXT NOT NULL,
  "type" "AssessmentType" NOT NULL DEFAULT 'SHORT_ANSWER',
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "Assessment_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "AssessmentAttempt" (
  "id" TEXT NOT NULL,
  "assessmentId" TEXT NOT NULL,
  "userId" TEXT NOT NULL,
  "answer" TEXT NOT NULL,
  "isCorrect" BOOLEAN NOT NULL,
  "feedback" TEXT NOT NULL,
  "responseTimeMs" INTEGER,
  "antiAiSignals" JSONB,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "AssessmentAttempt_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "AuthAttempt" (
  "id" TEXT NOT NULL,
  "userId" TEXT,
  "emailHash" TEXT NOT NULL,
  "success" BOOLEAN NOT NULL,
  "ip" TEXT,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "AuthAttempt_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "AiGenerationLog" (
  "id" TEXT NOT NULL,
  "routeId" TEXT NOT NULL,
  "provider" TEXT NOT NULL,
  "status" "AiLogStatus" NOT NULL,
  "promptMetadata" JSONB NOT NULL,
  "error" TEXT,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "AiGenerationLog_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "User_email_key" ON "User"("email");
CREATE INDEX "LearningRoute_userId_createdAt_idx" ON "LearningRoute"("userId", "createdAt");
CREATE INDEX "LearningSource_routeId_idx" ON "LearningSource"("routeId");
CREATE UNIQUE INDEX "Lesson_routeId_order_key" ON "Lesson"("routeId", "order");
CREATE UNIQUE INDEX "LessonProgress_userId_lessonId_key" ON "LessonProgress"("userId", "lessonId");

ALTER TABLE "LearningRoute" ADD CONSTRAINT "LearningRoute_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "LearningSource" ADD CONSTRAINT "LearningSource_routeId_fkey" FOREIGN KEY ("routeId") REFERENCES "LearningRoute"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "Lesson" ADD CONSTRAINT "Lesson_routeId_fkey" FOREIGN KEY ("routeId") REFERENCES "LearningRoute"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "LessonProgress" ADD CONSTRAINT "LessonProgress_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "LessonProgress" ADD CONSTRAINT "LessonProgress_lessonId_fkey" FOREIGN KEY ("lessonId") REFERENCES "Lesson"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "Assessment" ADD CONSTRAINT "Assessment_lessonId_fkey" FOREIGN KEY ("lessonId") REFERENCES "Lesson"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "AssessmentAttempt" ADD CONSTRAINT "AssessmentAttempt_assessmentId_fkey" FOREIGN KEY ("assessmentId") REFERENCES "Assessment"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "AssessmentAttempt" ADD CONSTRAINT "AssessmentAttempt_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "AuthAttempt" ADD CONSTRAINT "AuthAttempt_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;
ALTER TABLE "AiGenerationLog" ADD CONSTRAINT "AiGenerationLog_routeId_fkey" FOREIGN KEY ("routeId") REFERENCES "LearningRoute"("id") ON DELETE CASCADE ON UPDATE CASCADE;
