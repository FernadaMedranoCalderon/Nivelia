import { router, useFocusEffect, useLocalSearchParams } from 'expo-router';
import { useCallback, useState } from 'react';
import { ActivityIndicator, FlatList, Pressable, Text, View } from 'react-native';
import { api, apiErrorMessage } from '../../src/api/client';
import { Button } from '../../src/components/Button';
import { styles } from '../../src/ui/styles';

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

  if (loading) return <View style={styles.screen}><ActivityIndicator /></View>;
  if (error) return <View style={styles.screen}><Text style={styles.error}>{error}</Text><Button title="Reintentar" onPress={load} /></View>;
  if (!routeDetail) return null;

  return (
    <View style={styles.screen}>
      <Text style={styles.title}>{routeDetail.name}</Text>
      <Text style={styles.muted}>{routeDetail.progressPercent}% · {routeDetail.totalEstimatedMin} min</Text>
      <View style={styles.card}>
        <Text style={styles.h2}>Objetivos</Text>
        <Text style={styles.text}>{routeDetail.objectives}</Text>
      </View>
      {routeDetail.status !== 'READY' ? <Button title="Generar de nuevo" onPress={async () => { await api.post(`/routes/${id}/generate`); await load(); }} /> : null}
      <FlatList
        data={routeDetail.lessons}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ gap: 12, paddingBottom: 28 }}
        renderItem={({ item }) => {
          const completed = item.progress.some((progress) => Boolean(progress.completedAt));
          return (
            <Pressable style={styles.card} onPress={() => router.push(`/lessons/${item.id}`)}>
              <Text style={styles.h2}>{item.order}. {item.title}</Text>
              <Text style={styles.muted}>{item.estimatedMin} min · {completed ? 'Completada' : 'Pendiente'}</Text>
              <Text style={styles.text}>{item.objective}</Text>
            </Pressable>
          );
        }}
      />
    </View>
  );
}
