import { useFocusEffect, router } from 'expo-router';
import { useCallback, useState } from 'react';
import { FlatList, Pressable, RefreshControl, Text, TextInput, View } from 'react-native';
import type { RouteCard } from '@nivelia/shared';
import { api, apiErrorMessage } from '../src/api/client';
import { Button } from '../src/components/Button';
import { useAuthStore } from '../src/stores/auth-store';
import { colors, styles } from '../src/ui/styles';

type RoutesResponse = { items: RouteCard[]; page: number; totalPages: number; total: number };

export default function DashboardScreen() {
  const token = useAuthStore((state) => state.token);
  const [routes, setRoutes] = useState<RouteCard[]>([]);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async (nextPage = page, nextSearch = search) => {
    if (!token) {
      router.replace('/login');
      return;
    }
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
  }, [page, search, token]);

  useFocusEffect(useCallback(() => { void load(1, search); }, [load, search]));

  return (
    <View style={styles.screen}>
      <View style={styles.row}>
        <Text style={styles.title}>Rutas</Text>
        <Pressable onPress={() => router.push('/profile')}><Text style={{ color: colors.primary, fontWeight: '700' }}>Perfil</Text></Pressable>
      </View>
      <TextInput
        placeholder="Buscar por nombre"
        style={styles.input}
        value={search}
        onChangeText={(value) => {
          setSearch(value);
          void load(1, value);
        }}
      />
      <Button title="Nueva ruta" onPress={() => router.push('/routes/new')} />
      {error ? <Text style={styles.error}>{error}</Text> : null}
      <FlatList
        data={routes}
        keyExtractor={(item) => item.id}
        refreshControl={<RefreshControl refreshing={loading} onRefresh={() => load(1, search)} />}
        ListEmptyComponent={!loading ? <Text style={styles.muted}>No tienes rutas creadas.</Text> : null}
        contentContainerStyle={{ gap: 12, paddingBottom: 28 }}
        renderItem={({ item }) => (
          <Pressable style={styles.card} onPress={() => router.push(`/routes/${item.id}`)}>
            <View style={styles.row}>
              <Text style={styles.h2}>{item.name}</Text>
              <Text style={styles.badge}>{item.status}</Text>
            </View>
            <Text style={styles.muted}>{new Date(item.createdAt).toLocaleDateString()} · {item.totalEstimatedMin} min · {item.progressPercent}%</Text>
            <Text style={styles.muted}>{item.hasSources ? 'Con fuentes' : 'Sin fuentes cargadas'}</Text>
          </Pressable>
        )}
      />
      <View style={styles.row}>
        <Button title="Anterior" secondary disabled={page <= 1} onPress={() => load(page - 1, search)} />
        <Text style={styles.muted}>{page} / {totalPages}</Text>
        <Button title="Siguiente" secondary disabled={page >= totalPages} onPress={() => load(page + 1, search)} />
      </View>
    </View>
  );
}
