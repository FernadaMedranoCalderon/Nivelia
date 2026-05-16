import { ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { AiService } from '../ai/ai.service';
import { PrismaService } from '../prisma/prisma.service';
import { AssessmentAttemptDto } from './dto/evaluations.dto';

@Injectable()
export class EvaluationsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly ai: AiService
  ) {}

  async attempt(userId: string, lessonId: string, dto: AssessmentAttemptDto) {
    const lesson = await this.prisma.lesson.findUnique({
      where: { id: lessonId },
      include: { route: true, assessments: true }
    });
    if (!lesson) throw new NotFoundException('Lección no encontrada.');
    if (lesson.route.userId !== userId) throw new ForbiddenException('No tienes acceso a esta evaluación.');
    const assessment = lesson.assessments[0] ?? (await this.prisma.assessment.create({
      data: { lessonId, question: lesson.question, expectedAnswer: lesson.expectedAnswer }
    }));
    const feedback = this.ai.generateFeedback(dto.answer, assessment.expectedAnswer);
    return this.prisma.assessmentAttempt.create({
      data: {
        assessmentId: assessment.id,
        userId,
        answer: dto.answer,
        isCorrect: feedback.isCorrect,
        feedback: feedback.feedback,
        responseTimeMs: dto.responseTimeMs,
        antiAiSignals: {
          timerSeconds: 90,
          copyPasteBlocked: true,
          audio: 'AUDIO_STUB',
          keystroke: 'KEYSTROKE_STUB'
        }
      }
    });
  }
}
