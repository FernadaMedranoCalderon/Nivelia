import { useFocusEffect, router } from 'expo-router';
import { useCallback, useState } from 'react';
import { FlatList, Pressable, RefreshControl, Text, TextInput, View } from 'react-native';
import type { RouteCard } from '@nivelia/shared';
import { api, apiErrorMessage } from '../../src/api/client';
import { Button } from '../../src/components/Button';
import { colors, styles } from '../../src/ui/styles';

type RoutesResponse = { items: RouteCard[]; page: number; totalPages: number; total: number };

export default function DashboardScreen() {
  const [routes, setRoutes] = useState<RouteCard[]>([]);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async (nextPage = page, nextSearch = search) => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await api.get<RoutesResponse>('/routes', { params: { page: nextPage, search: nextSearch } });
      setRoutes(data.items);
      setPage(data.page);
      setTotalPages(data.totalPages);
    } catch (err) {
      setError(apiErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }, [page, search]);

  useFocusEffect(useCallback(() => { void load(1, search); }, [load, search]));

  return (
    <View style={styles.screen}>
      <View style={styles.sectionHeader}>
        <View>
          <Text style={styles.kicker}>Tu aprendizaje</Text>
          <Text style={styles.title}>Rutas</Text>
        </View>
        <Pressable style={styles.iconButton} onPress={() => router.push('/routes/new')} accessibilityRole="button" accessibilityLabel="Nueva ruta">
          <Text style={{ color: colors.primary, fontWeight: '800', fontSize: 24 }}>+</Text>
        </Pressable>
      </View>
      <TextInput
        placeholder="Buscar ruta"
        accessibilityLabel="Buscar rutas por nombre"
        style={styles.searchInput}
        value={search}
        onChangeText={(value) => {
          setSearch(value);
          void load(1, value);
        }}
      />
      {error ? <Text style={styles.error} accessibilityRole="alert">{error}</Text> : null}
      <FlatList
        data={routes}
        keyExtractor={(item) => item.id}
        refreshControl={<RefreshControl refreshing={loading} onRefresh={() => load(1, search)} accessibilityLabel="Actualizar rutas" />}
        ListEmptyComponent={!loading ? (
          <View style={styles.emptyState}>
            <Text style={styles.h2}>Aún no tienes rutas</Text>
            <Text style={styles.muted}>Crea una ruta con un objetivo de estudio y Nivelia organizará las primeras lecciones.</Text>
            <Button title="Crear primera ruta" onPress={() => router.push('/routes/new')} />
          </View>
        ) : null}
        contentContainerStyle={{ gap: 12, paddingBottom: 28, flexGrow: 1 }}
        renderItem={({ item }) => (
          <Pressable
            style={styles.cardPressable}
            onPress={() => router.push(`/routes/${item.id}`)}
            accessibilityRole="button"
            accessibilityLabel={`Ruta: ${item.name}`}
            accessibilityHint={`Abre la ruta ${item.name}. Estado: ${item.status}. Progreso: ${item.progressPercent} por ciento.`}
          >
            <View style={styles.rowTop}>
              <Text style={styles.cardTitle}>{item.name}</Text>
              <Text style={styles.badge}>{item.status}</Text>
            </View>
            <Text style={styles.muted}>{new Date(item.createdAt).toLocaleDateString()} · {item.totalEstimatedMin} min</Text>
            <View style={styles.progressTrack}>
              <View style={[styles.progressFill, { width: `${Math.min(100, Math.max(0, item.progressPercent))}%` }]} />
            </View>
            <Text style={styles.muted}>{item.progressPercent}% completado · {item.hasSources ? 'Con fuentes' : 'Sin fuentes'}</Text>
          </Pressable>
        )}
      />
      <View style={styles.row}>
        <Button title="Anterior" secondary disabled={page <= 1} onPress={() => load(page - 1, search)} accessibilityHint="Ir a la página anterior" />
        <Text style={styles.muted} accessibilityRole="text" accessibilityLabel={`Página ${page} de ${totalPages}`}>{page} / {totalPages}</Text>
        <Button title="Siguiente" secondary disabled={page >= totalPages} onPress={() => load(page + 1, search)} accessibilityHint="Ir a la página siguiente" />
      </View>
    </View>
  );
}
