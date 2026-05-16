import { describe, expect, it } from 'vitest';
import { createRouteSchema, registerSchema, sourceSchema } from './forms';

describe('mobile form schemas', () => {
  it('enforces secure registration data', () => {
    expect(registerSchema.safeParse({ email: 'bad', password: '123' }).success).toBe(false);
    expect(registerSchema.safeParse({ email: 'demo@nivelia.local', password: 'Nivelia1!' }).success).toBe(true);
  });

  it('validates route and source forms', () => {
    expect(createRouteSchema.safeParse({ objectives: 'Aprender cálculo', instructions: 'Con ejemplos', withoutSources: true }).success).toBe(true);
    expect(sourceSchema.safeParse({ kind: 'FILE', originalName: 'video.mp4', sizeBytes: 100 }).success).toBe(false);
  });
});
