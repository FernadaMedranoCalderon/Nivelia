import { ConfigService } from '@nestjs/config';
import { AiService } from './ai.service';

describe('AiService', () => {
  it('uses mock provider and returns a valid generated route', async () => {
    const service = new AiService({ get: () => undefined } as unknown as ConfigService);
    const route = await service.generateLearningRoute({
      objectives: 'Aprender fundamentos de cálculo diferencial',
      instructions: 'Usar ejemplos breves y evaluación corta.',
      sources: []
    });
    expect(service.providerName).toBe('mock');
    expect(route.lessons.length).toBeGreaterThan(0);
    expect(route.lessons[0].question).toEqual(expect.any(String));
  });
});
