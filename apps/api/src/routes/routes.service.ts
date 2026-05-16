import { ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { createRouteSchema } from '@nivelia/shared';
import { Prisma } from '@prisma/client';
import { AiService } from '../ai/ai.service';
import { PrismaService } from '../prisma/prisma.service';
import { CreateRouteDto, UpdateRouteDto } from './dto/routes.dto';

@Injectable()
export class RoutesService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly ai: AiService
  ) {}

  async list(userId: string, page = 1, search = '') {
    const pageSize = 5;
    const where: Prisma.LearningRouteWhereInput = {
      userId,
      ...(search.trim() ? { name: { contains: search.trim(), mode: 'insensitive' } } : {})
    };
    const [items, total] = await Promise.all([
      this.prisma.learningRoute.findMany({
        where,
        orderBy: { createdAt: 'desc' },
        skip: (Math.max(page, 1) - 1) * pageSize,
        take: pageSize,
        include: { lessons: { include: { progress: { where: { userId } } } } }
      }),
      this.prisma.learningRoute.count({ where })
    ]);
    return {
      items: items.map((route) => this.toCard(route)),
      page: Math.max(page, 1),
      pageSize,
      total,
      totalPages: Math.max(1, Math.ceil(total / pageSize))
    };
  }

  async create(userId: string, dto: CreateRouteDto) {
    const input = createRouteSchema.parse(dto);
    return this.prisma.learningRoute.create({
      data: {
        userId,
        name: this.deriveDraftName(input.objectives),
        objectives: input.objectives,
        instructions: input.instructions,
        hasSources: !input.withoutSources
      }
    });
  }

  async getById(userId: string, id: string) {
    const route = await this.prisma.learningRoute.findFirst({
      where: { id, userId },
      include: {
        sources: true,
        lessons: { orderBy: { order: 'asc' }, include: { progress: { where: { userId } } } }
      }
    });
    if (!route) throw new NotFoundException('Ruta no encontrada.');
    return { ...route, progressPercent: this.calculateProgress(route.lessons) };
  }

  async update(userId: string, id: string, dto: UpdateRouteDto) {
    await this.ensureOwned(userId, id);
    return this.prisma.learningRoute.update({ where: { id }, data: dto });
  }

  async remove(userId: string, id: string) {
    await this.ensureOwned(userId, id);
    await this.prisma.learningRoute.delete({ where: { id } });
    return { ok: true };
  }

  async generate(userId: string, id: string) {
    const route = await this.prisma.learningRoute.findFirst({
      where: { id, userId },
      include: { sources: true }
    });
    if (!route) throw new NotFoundException('Ruta no encontrada.');
    await this.prisma.learningRoute.update({ where: { id }, data: { status: 'PROCESSING' } });
    try {
      const generated = await this.ai.generateLearningRoute({
        objectives: route.objectives,
        instructions: route.instructions,
        sources: route.sources.map((source) => source.extractedSummary ?? source.originalName ?? source.url ?? 'Fuente registrada')
      });
      await this.prisma.$transaction(async (tx) => {
        await tx.lesson.deleteMany({ where: { routeId: id } });
        for (const [index, lesson] of generated.lessons.entries()) {
          const created = await tx.lesson.create({
            data: {
              routeId: id,
              title: lesson.title,
              objective: lesson.objective,
              content: lesson.content,
              estimatedMin: lesson.estimatedMin,
              order: index + 1,
              activity: lesson.activity,
              question: lesson.question,
              expectedAnswer: lesson.expectedAnswer,
              conceptTag: lesson.conceptTag
            }
          });
          await tx.assessment.create({
            data: {
              lessonId: created.id,
              question: lesson.question,
              expectedAnswer: lesson.expectedAnswer
            }
          });
        }
        await tx.learningRoute.update({
          where: { id },
          data: {
            name: generated.routeName,
            status: 'READY',
            totalEstimatedMin: generated.lessons.reduce((sum, lesson) => sum + lesson.estimatedMin, 0),
            hasSources: route.sources.length > 0
          }
        });
        await tx.aiGenerationLog.create({
          data: {
            routeId: id,
            provider: this.ai.providerName,
            status: 'SUCCESS',
            promptMetadata: {
              objectivesLength: route.objectives.length,
              instructionsLength: route.instructions.length,
              sourcesCount: route.sources.length
            }
          }
        });
      });
      return this.getById(userId, id);
    } catch (error) {
      await this.prisma.learningRoute.update({ where: { id }, data: { status: 'FAILED' } });
      await this.prisma.aiGenerationLog.create({
        data: {
          routeId: id,
          provider: this.ai.providerName,
          status: 'FAILED',
          promptMetadata: { objectivesLength: route.objectives.length, sourcesCount: route.sources.length },
          error: error instanceof Error ? error.message : 'Error desconocido'
        }
      });
      throw error;
    }
  }

  async getLessons(userId: string, routeId: string) {
    await this.ensureOwned(userId, routeId);
    return this.prisma.lesson.findMany({
      where: { routeId },
      orderBy: { order: 'asc' },
      include: { progress: { where: { userId } } }
    });
  }

  private async ensureOwned(userId: string, id: string) {
    const route = await this.prisma.learningRoute.findFirst({ where: { id, userId } });
    if (!route) throw new ForbiddenException('No tienes acceso a esta ruta.');
    return route;
  }

  private toCard(route: { id: string; name: string; objectives: string; createdAt: Date; totalEstimatedMin: number; hasSources: boolean; status: string; lessons: Array<{ progress: Array<{ completedAt: Date | null }> }> }) {
    return {
      id: route.id,
      name: route.name,
      objectives: route.objectives,
      createdAt: route.createdAt.toISOString(),
      progressPercent: this.calculateProgress(route.lessons),
      totalEstimatedMin: route.totalEstimatedMin,
      hasSources: route.hasSources,
      status: route.status
    };
  }

  private calculateProgress(lessons: Array<{ progress: Array<{ completedAt: Date | null }> }>) {
    if (lessons.length === 0) return 0;
    const completed = lessons.filter((lesson) => lesson.progress.some((progress) => Boolean(progress.completedAt))).length;
    return Math.round((completed / lessons.length) * 100);
  }

  private deriveDraftName(objectives: string) {
    return objectives.length > 48 ? `${objectives.slice(0, 45)}...` : objectives;
  }
}
