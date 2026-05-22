import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { generatedRouteSchema } from '@nivelia/shared';
import { AiProvider, GenerateRouteInput } from './ai-provider.interface';
import { MockAiProvider } from './mock-ai.provider';
import { OpenAiCompatibleProvider } from './openai-compatible.provider';

@Injectable()
export class AiService {
  private readonly provider: AiProvider;

  constructor(config: ConfigService) {
    const providerName = config.get<string>('AI_PROVIDER') ?? 'mock';

    if (providerName === 'openrouter') {
      const apiKey = config.get<string>('OPENROUTER_API_KEY');
      if (!apiKey) {
        this.provider = new MockAiProvider();
        return;
      }
      this.provider = new OpenAiCompatibleProvider(
        apiKey,
        config.get<string>('OPENROUTER_BASE_URL') ?? 'https://openrouter.ai/api/v1',
        config.get<string>('OPENROUTER_MODEL') ?? 'openrouter/free',
        {
          'HTTP-Referer': config.get<string>('OPENROUTER_HTTP_REFERER') ?? '',
          'X-OpenRouter-Title': config.get<string>('OPENROUTER_TITLE') ?? 'Nivelia'
        }
      );
    } else if (providerName !== 'mock') {
      const apiKey = config.get<string>('AI_API_KEY');
      if (apiKey) {
        this.provider = new OpenAiCompatibleProvider(
          apiKey,
          config.get<string>('AI_BASE_URL') ?? 'https://api.openai.com/v1',
          config.get<string>('AI_MODEL') ?? 'gpt-4o-mini'
        );
      } else {
        this.provider = new MockAiProvider();
      }
    } else {
      this.provider = new MockAiProvider();
    }
  }

  get providerName() {
    return this.provider.name;
  }

  async generateLearningRoute(input: GenerateRouteInput) {
    this.validateInput(input);
    const result = await this.provider.generateLearningRoute({
      objectives: input.objectives.trim(),
      instructions: input.instructions.trim(),
      sources: input.sources.map((source) => source.slice(0, 1200))
    });
    return generatedRouteSchema.parse(result);
  }

  generateFeedback(answer: string, expectedAnswer: string) {
    const normalizedAnswer = answer.trim().toLowerCase();
    const expectedTerms = expectedAnswer.toLowerCase().split(/\W+/).filter((term) => term.length > 4);
    const matches = expectedTerms.filter((term) => normalizedAnswer.includes(term)).length;
    const isCorrect = normalizedAnswer.length >= 8 && matches >= Math.min(2, expectedTerms.length);
    return {
      isCorrect,
      feedback: isCorrect
        ? 'Respuesta aceptada: conecta el criterio esperado con una explicación verificable.'
        : 'Respuesta incompleta: vuelve al concepto asociado y agrega una justificación concreta.'
    };
  }

  private validateInput(input: GenerateRouteInput) {
    if (input.objectives.trim().length < 10) {
      throw new Error('Los objetivos no cumplen la longitud mínima.');
    }
    if (!input.instructions.trim() || input.instructions.length > 1000) {
      throw new Error('Las instrucciones son obligatorias y no pueden superar 1000 caracteres.');
    }
  }
}
