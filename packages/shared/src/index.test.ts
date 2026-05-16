import { describe, expect, it } from 'vitest';
import { createRouteSchema, passwordSchema, sourceSchema } from './index';

describe('shared validation schemas', () => {
  it('validates password complexity', () => {
    expect(passwordSchema.safeParse('Weak1234').success).toBe(false);
    expect(passwordSchema.safeParse('Nivelia1!').success).toBe(true);
  });

  it('validates route configuration limits', () => {
    expect(createRouteSchema.safeParse({ objectives: 'short', instructions: 'x' }).success).toBe(false);
    expect(createRouteSchema.safeParse({ objectives: 'Aprender álgebra lineal', instructions: 'Explicar con ejemplos', withoutSources: true }).success).toBe(true);
  });

  it('rejects unsupported source files and large files', () => {
    expect(sourceSchema.safeParse({ kind: 'FILE', originalName: 'virus.exe', sizeBytes: 10 }).success).toBe(false);
    expect(sourceSchema.safeParse({ kind: 'FILE', originalName: 'clase.pdf', sizeBytes: 51 * 1024 * 1024 }).success).toBe(false);
    expect(sourceSchema.safeParse({ kind: 'FILE', originalName: 'clase.pdf', sizeBytes: 1024 }).success).toBe(true);
  });
});
