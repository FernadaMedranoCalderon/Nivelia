import Feather from '@expo/vector-icons/Feather';
import { useLocalSearchParams } from 'expo-router';
import { useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, KeyboardAvoidingView, Platform, ScrollView, Text, TextInput, View } from 'react-native';
import { api, apiErrorMessage } from '../../../src/api/client';
import { Button } from '../../../src/components/Button';
import { colors, styles } from '../../../src/ui/styles';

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

  if (loading) return <View style={styles.screen}><ActivityIndicator accessibilityLabel="Cargando lección" /></View>;
  if (error) return <View style={styles.screen}><Text style={styles.error} accessibilityRole="alert">{error}</Text><Button title="Reintentar" onPress={load} accessibilityHint="Intenta cargar la lección nuevamente" /></View>;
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
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.page}>
      <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={styles.lessonContent}>
        <View style={styles.lessonHero}>
          <View style={styles.inlineTitle}>
            <Feather name={lesson.completed ? 'check-circle' : 'book-open'} color={lesson.completed ? colors.success : colors.primary} size={22} />
            <Text style={styles.kicker}>{lesson.completed ? 'Lección completada' : 'Lección activa'}</Text>
          </View>
          <Text style={styles.title} accessibilityRole="header">{lesson.title}</Text>
          <View style={styles.routeStatusRow}>
            <Text style={styles.badge}>{lesson.estimatedMin} min</Text>
            <Text style={styles.muted}>{lesson.completed ? 'Completada' : 'Pendiente'}</Text>
          </View>
        </View>

        <View style={styles.card}>
          <View style={styles.inlineTitle}>
            <Feather name="target" color={colors.primary} size={20} />
            <Text style={styles.h2}>Objetivo</Text>
          </View>
          <Text style={styles.text}>{lesson.objective}</Text>
        </View>

        <View style={styles.lessonBlock}>
          <View style={styles.inlineTitle}>
            <Feather name="file-text" color={colors.primary} size={20} />
            <Text style={styles.h2}>Contenido</Text>
          </View>
          <Text style={styles.lessonBody}>{lesson.content}</Text>
        </View>

        <View style={styles.callout}>
          <View style={styles.inlineTitle}>
            <Feather name="edit-3" color={colors.primary} size={20} />
            <Text style={styles.h2}>Actividad</Text>
          </View>
          <Text style={styles.text}>{lesson.activity}</Text>
        </View>

        <View style={styles.evaluationCard}>
          <View style={styles.rowTop}>
            <View style={{ flex: 1 }}>
              <Text style={styles.label}>Evaluación</Text>
              <Text style={styles.h2}>Respuesta corta</Text>
            </View>
            <View style={styles.timerPill}>
              <Feather name="clock" color={colors.primaryDark} size={16} />
              <Text style={styles.timerText}>{secondsLeft}s</Text>
            </View>
          </View>
          <Text style={styles.text}>{lesson.question}</Text>
          <TextInput
            multiline
            placeholder="Respuesta corta"
            accessibilityLabel="Respuesta de evaluación"
            style={[styles.input, styles.textArea]}
            value={answer}
            onChangeText={setAnswer}
          />
          <Button title="Enviar respuesta" disabled={answer.trim().length < 4} onPress={submit} accessibilityHint="Envía tu respuesta para recibir retroalimentación" />
          {attempt ? (
            <View style={attempt.isCorrect ? styles.feedbackSuccess : styles.feedbackError}>
              <Feather name={attempt.isCorrect ? 'check-circle' : 'alert-circle'} color={attempt.isCorrect ? colors.success : colors.danger} size={18} />
              <Text style={attempt.isCorrect ? styles.feedbackSuccessText : styles.feedbackErrorText} accessibilityRole="alert">{attempt.feedback}</Text>
            </View>
          ) : null}
        </View>
        {!lesson.completed ? <Button title="Marcar lección completada" secondary accessibilityHint="Marca esta lección como completada sin enviar evaluación" onPress={async () => { await api.post(`/lessons/${lesson.id}/complete`); await load(); }} /> : null}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
