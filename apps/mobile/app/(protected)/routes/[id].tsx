import Feather from '@expo/vector-icons/Feather';
import { router, useFocusEffect, useLocalSearchParams } from 'expo-router';
import { useCallback, useState } from 'react';
import { ActivityIndicator, Pressable, ScrollView, Text, View } from 'react-native';
import { api, apiErrorMessage } from '../../../src/api/client';
import { Button } from '../../../src/components/Button';
import { colors, styles } from '../../../src/ui/styles';

type Lesson = { id: string; title: string; objective: string; estimatedMin: number; order: number; progress: Array<{ completedAt: string | null }> };
type RouteDetail = { id: string; name: string; objectives: string; status: string; totalEstimatedMin: number; progressPercent: number; lessons: Lesson[] };

export default function RouteDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [routeDetail, setRouteDetail] = useState<RouteDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    if (!id) return;
    setLoading(true);
    setError(null);
    try {
      const { data } = await api.get<RouteDetail>(`/routes/${id}`);
      setRouteDetail(data);
    } catch (err) {
      setError(apiErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }, [id]);

  useFocusEffect(useCallback(() => { void load(); }, [load]));

  if (loading) return <View style={styles.screen}><ActivityIndicator accessibilityLabel="Cargando ruta" /></View>;
  if (error) return <View style={styles.screen}><Text style={styles.error} accessibilityRole="alert">{error}</Text><Button title="Reintentar" onPress={load} accessibilityHint="Intenta cargar la ruta nuevamente" /></View>;
  if (!routeDetail) return null;

  const completedLessons = routeDetail.lessons.filter((lesson) => lesson.progress.some((progress) => Boolean(progress.completedAt))).length;
  const lessonCount = routeDetail.lessons.length;
  const nextLesson = routeDetail.lessons.find((lesson) => !lesson.progress.some((progress) => Boolean(progress.completedAt))) ?? routeDetail.lessons[0];

  return (
    <ScrollView style={styles.page} contentContainerStyle={styles.routeDetailContent}>
      <View style={styles.routeHero}>
        <Text style={styles.kicker}>Ruta de aprendizaje</Text>
        <Text style={styles.title} accessibilityRole="header">{routeDetail.name}</Text>
        <View style={styles.routeStatusRow}>
          <Text style={styles.badge}>{routeDetail.status}</Text>
          <Text style={styles.muted} accessibilityLabel={`${routeDetail.progressPercent} por ciento completado`}>{routeDetail.progressPercent}% completado</Text>
        </View>
        <View style={styles.progressTrack}>
          <View style={[styles.progressFill, { width: `${Math.min(100, Math.max(0, routeDetail.progressPercent))}%` }]} />
        </View>
      </View>

      <View style={styles.statsGrid}>
        <View style={styles.statBox}>
          <Feather name="check-circle" color={colors.success} size={20} />
          <Text style={styles.statValue}>{completedLessons}/{lessonCount}</Text>
          <Text style={styles.statLabel}>lecciones</Text>
        </View>
        <View style={styles.statBox}>
          <Feather name="clock" color={colors.primary} size={20} />
          <Text style={styles.statValue}>{routeDetail.totalEstimatedMin}</Text>
          <Text style={styles.statLabel}>minutos</Text>
        </View>
        <View style={styles.statBox}>
          <Feather name="target" color={colors.warn} size={20} />
          <Text style={styles.statValue}>{routeDetail.progressPercent}%</Text>
          <Text style={styles.statLabel}>avance</Text>
        </View>
      </View>

      {nextLesson ? (
        <View style={styles.callout}>
          <View style={styles.rowTop}>
            <View style={{ flex: 1 }}>
              <Text style={styles.label}>Siguiente paso</Text>
              <Text style={styles.cardTitle}>{nextLesson.order}. {nextLesson.title}</Text>
            </View>
            <Feather name="arrow-right-circle" color={colors.primary} size={24} />
          </View>
          <Text style={styles.muted}>{nextLesson.estimatedMin} min · {nextLesson.objective}</Text>
          <Button title="Continuar lección" onPress={() => router.push(`/lessons/${nextLesson.id}`)} />
        </View>
      ) : null}

      <View style={styles.card}>
        <View style={styles.inlineTitle}>
          <Feather name="flag" color={colors.primary} size={20} />
          <Text style={styles.h2}>Objetivo</Text>
        </View>
        <Text style={styles.text}>{routeDetail.objectives}</Text>
      </View>

      {routeDetail.status !== 'READY' ? <Button title="Generar de nuevo" accessibilityHint="Regenera el contenido de la ruta con IA" onPress={async () => { await api.post(`/routes/${id}/generate`); await load(); }} /> : null}

      <View style={styles.lessonSection}>
        <View style={styles.inlineTitle}>
          <Feather name="list" color={colors.primary} size={20} />
          <Text style={styles.h2}>Lecciones</Text>
        </View>
        {routeDetail.lessons.map((item) => {
          const completed = item.progress.some((progress) => Boolean(progress.completedAt));
          return (
            <Pressable
              key={item.id}
              style={styles.cardPressable}
              onPress={() => router.push(`/lessons/${item.id}`)}
              accessibilityRole="button"
              accessibilityLabel={`Lección ${item.order}: ${item.title}`}
              accessibilityHint={`Abre la lección ${item.title}. ${completed ? 'Completada' : 'Pendiente'}. Duración estimada: ${item.estimatedMin} minutos.`}
            >
              <View style={styles.rowTop}>
                <View style={[styles.lessonNumber, completed && styles.lessonNumberDone]}>
                  <Text style={[styles.lessonNumberText, completed && styles.lessonNumberTextDone]}>{item.order}</Text>
                </View>
                <View style={{ flex: 1, gap: 4 }}>
                  <Text style={styles.cardTitle}>{item.title}</Text>
                  <Text style={styles.muted}>{item.estimatedMin} min · {completed ? 'Completada' : 'Pendiente'}</Text>
                </View>
                <Feather name={completed ? 'check-circle' : 'chevron-right'} color={completed ? colors.success : colors.muted} size={22} />
              </View>
              <Text style={styles.text}>{item.objective}</Text>
            </Pressable>
          );
        })}
      </View>
    </ScrollView>
  );
}
