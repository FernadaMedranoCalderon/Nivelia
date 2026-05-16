import type { GeneratedRoute } from '@nivelia/shared';

export type GenerateRouteInput = {
  objectives: string;
  instructions: string;
  sources: string[];
};

export interface AiProvider {
  readonly name: string;
  generateLearningRoute(input: GenerateRouteInput): Promise<GeneratedRoute>;
}
