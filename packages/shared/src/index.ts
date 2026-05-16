import { z } from 'zod';

export const passwordSchema = z
  .string()
  .min(8, 'La contraseña debe tener al menos 8 caracteres.')
  .regex(/[A-Z]/, 'La contraseña debe incluir una mayúscula.')
  .regex(/[a-z]/, 'La contraseña debe incluir una minúscula.')
  .regex(/[0-9]/, 'La contraseña debe incluir un número.')
  .regex(/[^A-Za-z0-9]/, 'La contraseña debe incluir un carácter especial.');

export const emailSchema = z.string().email('El correo electrónico no es válido.');

export const loginSchema = z.object({
  email: emailSchema,
  password: z.string().min(1, 'La contraseña es obligatoria.')
});

export const registerSchema = z.object({
  email: emailSchema,
  password: passwordSchema
});

export const createRouteSchema = z.object({
  objectives: z.string().trim().min(10, 'El objetivo debe tener al menos 10 caracteres.'),
  instructions: z
    .string()
    .trim()
    .min(1, 'Las instrucciones son obligatorias.')
    .max(1000, 'Las instrucciones no pueden superar 1000 caracteres.'),
  withoutSources: z.boolean().optional()
});

export const allowedFileExtensions = ['pdf', 'docx', 'doc', 'pptx'] as const;
export const maxSourceFileSizeBytes = 50 * 1024 * 1024;

export const sourceSchema = z
  .object({
    kind: z.enum(['FILE', 'URL']),
    originalName: z.string().trim().optional(),
    sizeBytes: z.number().int().nonnegative().optional(),
    mimeType: z.string().trim().optional(),
    url: z.string().trim().optional()
  })
  .superRefine((value, ctx) => {
    if (value.kind === 'FILE') {
      if (!value.originalName) {
        ctx.addIssue({ code: z.ZodIssueCode.custom, path: ['originalName'], message: 'El nombre del archivo es obligatorio.' });
        return;
      }
      const extension = value.originalName.split('.').pop()?.toLowerCase() ?? '';
      if (!allowedFileExtensions.includes(extension as (typeof allowedFileExtensions)[number])) {
        ctx.addIssue({ code: z.ZodIssueCode.custom, path: ['originalName'], message: 'Formato no permitido. Usa PDF, DOCX, DOC o PPTX.' });
      }
      if (typeof value.sizeBytes !== 'number') {
        ctx.addIssue({ code: z.ZodIssueCode.custom, path: ['sizeBytes'], message: 'El tamaño del archivo es obligatorio.' });
      } else if (value.sizeBytes > maxSourceFileSizeBytes) {
        ctx.addIssue({ code: z.ZodIssueCode.custom, path: ['sizeBytes'], message: 'El archivo no puede superar 50 MB.' });
      }
    }

    if (value.kind === 'URL') {
      if (!value.url) {
        ctx.addIssue({ code: z.ZodIssueCode.custom, path: ['url'], message: 'La URL es obligatoria.' });
        return;
      }
      try {
        const parsed = new URL(value.url);
        if (!['http:', 'https:'].includes(parsed.protocol)) {
          ctx.addIssue({ code: z.ZodIssueCode.custom, path: ['url'], message: 'La URL debe usar HTTP o HTTPS.' });
        }
      } catch {
        ctx.addIssue({ code: z.ZodIssueCode.custom, path: ['url'], message: 'La URL no tiene un formato válido.' });
      }
    }
  });

export const generatedRouteSchema = z.object({
  routeName: z.string().trim().min(3),
  lessons: z
    .array(
      z.object({
        title: z.string().trim().min(3),
        objective: z.string().trim().min(5),
        content: z.string().trim().min(20),
        estimatedMin: z.number().int().min(3).max(10),
        activity: z.string().trim().min(10),
        question: z.string().trim().min(10),
        expectedAnswer: z.string().trim().min(2),
        conceptTag: z.string().trim().min(2)
      })
    )
    .min(1)
});

export type LoginInput = z.infer<typeof loginSchema>;
export type RegisterInput = z.infer<typeof registerSchema>;
export type CreateRouteInput = z.infer<typeof createRouteSchema>;
export type SourceInput = z.infer<typeof sourceSchema>;
export type GeneratedRoute = z.infer<typeof generatedRouteSchema>;

export type RouteStatus = 'DRAFT' | 'PROCESSING' | 'READY' | 'FAILED';

export type RouteCard = {
  id: string;
  name: string;
  objectives: string;
  createdAt: string;
  progressPercent: number;
  totalEstimatedMin: number;
  hasSources: boolean;
  status: RouteStatus;
};

export type LessonSummary = {
  id: string;
  title: string;
  objective: string;
  estimatedMin: number;
  order: number;
  completed: boolean;
};
