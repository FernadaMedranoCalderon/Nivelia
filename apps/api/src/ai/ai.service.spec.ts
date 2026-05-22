import { ConfigService } from '@nestjs/config';
import { AiService } from './ai.service';
import { parseAiJsonContent } from './openai-compatible.provider';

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

  it('creates OpenRouter provider when AI_PROVIDER=openrouter and key is set', async () => {
    const config = {
      get: (key: string) => {
        const map: Record<string, string> = {
          AI_PROVIDER: 'openrouter',
          OPENROUTER_API_KEY: 'sk-or-v1-test-key'
        };
        return map[key];
      }
    } as unknown as ConfigService;
    const service = new AiService(config);
    expect(service.providerName).toBe('openai-compatible');
  });

  it('falls back to mock when AI_PROVIDER=openrouter but key is missing', async () => {
    const config = {
      get: (key: string) => key === 'AI_PROVIDER' ? 'openrouter' : undefined
    } as unknown as ConfigService;
    const service = new AiService(config);
    expect(service.providerName).toBe('mock');
  });

  it('parses provider JSON even when wrapped in a markdown fence', () => {
    expect(parseAiJsonContent('```json\n{"routeName":"Ruta real","lessons":[]}\n```')).toEqual({
      routeName: 'Ruta real',
      lessons: []
    });
  });
});
