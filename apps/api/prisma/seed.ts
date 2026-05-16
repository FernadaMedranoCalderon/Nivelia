import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  const passwordHash = await bcrypt.hash('Nivelia1!', 12);
  const user = await prisma.user.upsert({
    where: { email: 'demo@nivelia.local' },
    update: {},
    create: { email: 'demo@nivelia.local', passwordHash }
  });

  const route = await prisma.learningRoute.create({
    data: {
      userId: user.id,
      name: 'Ruta demo de aprendizaje activo',
      objectives: 'Aprender a estructurar una sesión de estudio activa.',
      instructions: 'Usar ejemplos breves y evaluación corta.',
      status: 'READY',
      hasSources: true,
      totalEstimatedMin: 16
    }
  });

  await prisma.learningSource.create({
    data: {
      routeId: route.id,
      type: 'WEB_URL',
      url: 'https://example.com/nivelia-demo',
      extractedSummary: 'Fuente demo para validar el flujo de generación.'
    }
  });

  for (const [index, title] of ['Conceptos base', 'Aplicación', 'Cierre evaluativo'].entries()) {
    const lesson = await prisma.lesson.create({
      data: {
        routeId: route.id,
        title,
        objective: `Completar la sección ${index + 1}.`,
        content: 'Contenido demo generado para probar la navegación, progreso y evaluación.',
        estimatedMin: index === 1 ? 6 : 5,
        order: index + 1,
        activity: 'Redacta una respuesta breve sobre el concepto revisado.',
        question: '¿Qué evidencia demuestra que comprendiste esta lección?',
        expectedAnswer: 'Una evidencia concreta, verificable y relacionada con el objetivo.',
        conceptTag: 'demo'
      }
    });
    await prisma.assessment.create({
      data: {
        lessonId: lesson.id,
        question: lesson.question,
        expectedAnswer: lesson.expectedAnswer
      }
    });
  }
}

main()
  .then(async () => prisma.$disconnect())
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
