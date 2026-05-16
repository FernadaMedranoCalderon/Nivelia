import { Test } from '@nestjs/testing';
import { AiService } from '../ai/ai.service';
import { PrismaService } from '../prisma/prisma.service';
import { RoutesService } from './routes.service';

describe('RoutesService', () => {
  const prisma = {
    learningRoute: {
      findMany: jest.fn(),
      count: jest.fn(),
      create: jest.fn()
    }
  };

  let service: RoutesService;

  beforeEach(async () => {
    jest.clearAllMocks();
    const module = await Test.createTestingModule({
      providers: [
        RoutesService,
        { provide: PrismaService, useValue: prisma },
        { provide: AiService, useValue: {} }
      ]
    }).compile();
    service = module.get(RoutesService);
  });

  it('lists owned routes with page size five and descending order', async () => {
    prisma.learningRoute.findMany.mockResolvedValue([]);
    prisma.learningRoute.count.mockResolvedValue(0);
    await service.list('u1', 2, 'mate');
    expect(prisma.learningRoute.findMany).toHaveBeenCalledWith(expect.objectContaining({
      where: { userId: 'u1', name: { contains: 'mate', mode: 'insensitive' } },
      orderBy: { createdAt: 'desc' },
      skip: 5,
      take: 5
    }));
  });
});
