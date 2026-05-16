import { ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class LessonsService {
  constructor(private readonly prisma: PrismaService) {}

  async get(userId: string, id: string) {
    const lesson = await this.prisma.lesson.findUnique({
      where: { id },
      include: {
        route: true,
        progress: { where: { userId } },
        assessments: true
      }
    });
    if (!lesson) throw new NotFoundException('Lección no encontrada.');
    if (lesson.route.userId !== userId) throw new ForbiddenException('No tienes acceso a esta lección.');
    return { ...lesson, completed: lesson.progress.some((progress) => Boolean(progress.completedAt)) };
  }

  async complete(userId: string, id: string) {
    await this.get(userId, id);
    return this.prisma.lessonProgress.upsert({
      where: { userId_lessonId: { userId, lessonId: id } },
      update: { completedAt: new Date() },
      create: { userId, lessonId: id, completedAt: new Date() }
    });
  }
}
