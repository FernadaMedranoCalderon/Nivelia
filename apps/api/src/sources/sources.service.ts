import { BadRequestException, ForbiddenException, Injectable } from '@nestjs/common';
import { sourceSchema } from '@nivelia/shared';
import { SourceType } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateSourceDto } from './dto/sources.dto';

@Injectable()
export class SourcesService {
  constructor(private readonly prisma: PrismaService) {}

  async create(userId: string, routeId: string, dto: CreateSourceDto) {
    await this.ensureRouteOwned(userId, routeId);
    const parsed = sourceSchema.parse(dto);
    const data = parsed.kind === 'FILE' ? this.fileData(parsed) : this.urlData(parsed.url ?? '');
    const source = await this.prisma.learningSource.create({
      data: {
        routeId,
        ...data,
        validationStatus: 'VALID',
        extractionStatus: 'EXTRACTED',
        extractedSummary: this.extractionSummary(data)
      }
    });
    await this.prisma.learningRoute.update({ where: { id: routeId }, data: { hasSources: true } });
    return source;
  }

  async list(userId: string, routeId: string) {
    await this.ensureRouteOwned(userId, routeId);
    return this.prisma.learningSource.findMany({ where: { routeId }, orderBy: { createdAt: 'desc' } });
  }

  private async ensureRouteOwned(userId: string, routeId: string) {
    const route = await this.prisma.learningRoute.findFirst({ where: { id: routeId, userId } });
    if (!route) throw new ForbiddenException('No tienes acceso a esta ruta.');
  }

  private fileData(parsed: { originalName?: string; sizeBytes?: number; mimeType?: string }) {
    return {
      type: SourceType.FILE,
      originalName: parsed.originalName,
      sizeBytes: parsed.sizeBytes,
      mimeType: parsed.mimeType ?? this.mimeFromName(parsed.originalName ?? '')
    };
  }

  private urlData(url: string) {
    const parsed = new URL(url);
    const host = parsed.hostname.toLowerCase();
    if (host.includes('youtube.com') || host.includes('youtu.be')) {
      const duration = Number(parsed.searchParams.get('durationMin') ?? '12');
      if (duration > 120) throw new BadRequestException('El video de YouTube no puede superar 120 minutos.');
      return { type: SourceType.YOUTUBE, url };
    }
    if (host.includes('tiktok.com')) return { type: SourceType.TIKTOK, url };
    return { type: SourceType.WEB_URL, url };
  }

  private extractionSummary(data: { type: SourceType; originalName?: string | null; url?: string | null }) {
    if (data.type === SourceType.FILE) {
      return `Extracción simulada aprobada para archivo ${data.originalName}. Malware scanner MVP: stub sin persistir contenido sensible.`;
    }
    return `Accesibilidad básica validada por formato y host para ${data.url}. Extracción real preparada para worker futuro.`;
  }

  private mimeFromName(name: string) {
    const ext = name.split('.').pop()?.toLowerCase();
    if (ext === 'pdf') return 'application/pdf';
    if (ext === 'docx') return 'application/vnd.openxmlformats-officedocument.wordprocessingml.document';
    if (ext === 'doc') return 'application/msword';
    if (ext === 'pptx') return 'application/vnd.openxmlformats-officedocument.presentationml.presentation';
    return 'application/octet-stream';
  }
}
