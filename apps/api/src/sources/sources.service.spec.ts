import { BadRequestException } from '@nestjs/common';
import { SourcesService } from './sources.service';

describe('SourcesService validation behavior', () => {
  it('rejects oversized YouTube duration hints', async () => {
    const prisma = {
      learningRoute: { findFirst: jest.fn().mockResolvedValue({ id: 'r1' }), update: jest.fn() },
      learningSource: { create: jest.fn() }
    };
    const service = new SourcesService(prisma as never);
    await expect(service.create('u1', 'r1', { kind: 'URL', url: 'https://youtube.com/watch?v=x&durationMin=130' })).rejects.toBeInstanceOf(BadRequestException);
  });
});
