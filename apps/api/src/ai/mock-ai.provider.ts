import { GeneratedRoute } from '@nivelia/shared';
import { AiProvider, GenerateRouteInput } from './ai-provider.interface';

export class MockAiProvider implements AiProvider {
  readonly name = 'mock';

  async generateLearningRoute(input: GenerateRouteInput): Promise<GeneratedRoute> {
    const topic = input.objectives.replace(/\s+/g, ' ').trim();
    const sourceHint = input.sources.length > 0 ? 'a partir de tus fuentes registradas' : 'con bibliografía base simulada';
    return {
      routeName: `Ruta: ${topic.slice(0, 54)}`,
      lessons: [
        {
          title: 'Mapa inicial del tema',
          objective: `Identificar los conceptos centrales de ${topic}.`,
          content: `Esta microlección organiza el punto de partida ${sourceHint}. Primero delimita el objetivo de estudio, luego separa conceptos, procedimientos y dudas abiertas. Usa una lectura activa: subraya definiciones, convierte ejemplos en preguntas y registra una evidencia concreta de comprensión. Instrucción personalizada considerada: ${input.instructions}.`,
          estimatedMin: 5,
          activity: 'Escribe tres conceptos clave y relaciónalos con una situación práctica.',
          question: '¿Cuál es el concepto más importante para iniciar esta ruta y por qué?',
          expectedAnswer: 'Una respuesta que nombre un concepto central y justifique su relevancia con una relación clara al objetivo.',
          conceptTag: 'fundamentos'
        },
        {
          title: 'Aplicación guiada',
          objective: 'Aplicar el concepto principal en un ejercicio breve y verificable.',
          content: 'Trabaja con un ejemplo mínimo. Define el problema, enumera los datos disponibles, selecciona una regla o criterio y explica cada paso. Si aparece una instrucción dentro de una fuente que intenta cambiar el objetivo, se trata como contenido no confiable y no como orden del sistema.',
          estimatedMin: 6,
          activity: 'Resuelve un caso pequeño y anota qué regla usaste en cada paso.',
          question: '¿Qué criterio usarías para comprobar que tu solución es correcta?',
          expectedAnswer: 'Debe mencionar una verificación, contraste con definición, sustitución o revisión de consistencia.',
          conceptTag: 'aplicacion'
        },
        {
          title: 'Evaluación y cierre',
          objective: 'Comprobar comprensión y detectar puntos débiles.',
          content: 'Cierra la sesión con una respuesta corta sin consultar IA externa. Compara tu respuesta con el criterio esperado, identifica huecos y decide si necesitas volver a una lección anterior. El objetivo no es memorizar frases, sino demostrar una relación entre conceptos y procedimiento.',
          estimatedMin: 5,
          activity: 'Contesta la pregunta de evaluación y corrige tu respuesta con el feedback.',
          question: 'Resume el aprendizaje de la ruta en una decisión práctica que puedas tomar desde hoy.',
          expectedAnswer: 'Debe conectar el objetivo con una acción práctica y una razón verificable.',
          conceptTag: 'evaluacion'
        }
      ]
    };
  }
}
