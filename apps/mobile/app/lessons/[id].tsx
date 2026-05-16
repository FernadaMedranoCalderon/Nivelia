import { useLocalSearchParams } from 'expo-router';
import { useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, ScrollView, Text, TextInput, View } from 'react-native';
import { api, apiErrorMessage } from '../../src/api/client';
import { Button } from '../../src/components/Button';
import { styles } from '../../src/ui/styles';

type Lesson = {
  id: string;
  title: string;
  objective: string;
  content: string;
  estimatedMin: number;
  activity: string;
  question: string;
  expectedAnswer: string;
  completed: boolean;
  assessments: Array<{ id: string; question: string }>;
};

type Attempt = { isCorrect: boolean; feedback: string };

export default function LessonScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [lesson, setLesson] = useState<Lesson | null>(null);
  const [answer, setAnswer] = useState('');
  const [attempt, setAttempt] = useState<Attempt | null>(null);
  const [startedAt] = useState(Date.now());
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const secondsLeft = useMemo(() => Math.max(0, 90 - Math.floor((Date.now() - startedAt) / 1000)), [startedAt, answer]);

  const load = async () => {
    if (!id) return;
    setLoading(true);
    setError(null);
    try {
      const { data } = await api.get<Lesson>(`/lessons/${id}`);
      setLesson(data);
    } catch (err) {
      setError(apiErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { void load(); }, [id]);

  if (loading) return <View style={styles.screen}><ActivityIndicator /></View>;
  if (error) return <View style={styles.screen}><Text style={styles.error}>{error}</Text><Button title="Reintentar" onPress={load} /></View>;
  if (!lesson) return null;

  const submit = async () => {
    try {
      const responseTimeMs = Date.now() - startedAt;
      const { data } = await api.post<Attempt>(`/lessons/${lesson.id}/assessments/attempt`, { answer, responseTimeMs });
      setAttempt(data);
      if (data.isCorrect) await api.post(`/lessons/${lesson.id}/complete`);
      await load();
    } catch (err) {
      setError(apiErrorMessage(err));
    }
  };

  return (
    <ScrollView style={{ flex: 1 }} contentContainerStyle={styles.screen}>
      <Text style={styles.title}>{lesson.title}</Text>
      <Text style={styles.muted}>{lesson.estimatedMin} min · {lesson.completed ? 'Completada' : 'Pendiente'}</Text>
      <Text style={styles.h2}>Objetivo</Text>
      <Text style={styles.text}>{lesson.objective}</Text>
      <Text style={styles.h2}>Contenido</Text>
      <Text style={styles.text}>{lesson.content}</Text>
      <View style={styles.card}>
        <Text style={styles.h2}>Actividad</Text>
        <Text style={styles.text}>{lesson.activity}</Text>
      </View>
      <View style={styles.card}>
        <Text style={styles.h2}>Evaluación · {secondsLeft}s</Text>
        <Text style={styles.text}>{lesson.question}</Text>
        <TextInput
          multiline
          contextMenuHidden
          placeholder="Respuesta corta"
          style={[styles.input, styles.textArea]}
          value={answer}
          onChangeText={setAnswer}
        />
        <Button title="Enviar respuesta" disabled={answer.trim().length < 4} onPress={submit} />
        {attempt ? <Text style={attempt.isCorrect ? styles.muted : styles.error}>{attempt.feedback}</Text> : null}
      </View>
      {!lesson.completed ? <Button title="Marcar lección completada" secondary onPress={async () => { await api.post(`/lessons/${lesson.id}/complete`); await load(); }} /> : null}
    </ScrollView>
  );
}
