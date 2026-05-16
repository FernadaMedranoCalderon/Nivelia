import Feather from '@expo/vector-icons/Feather';
import { Redirect, Tabs } from 'expo-router';
import { useAuthStore } from '../../src/stores/auth-store';
import { colors } from '../../src/ui/styles';

export default function ProtectedLayout() {
  const token = useAuthStore((state) => state.token);
  if (!token) return <Redirect href="/login" />;
  return (
    <Tabs
      screenOptions={{
        headerTitle: 'Nivelia',
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.muted,
        tabBarLabelStyle: { fontSize: 12, fontWeight: '700' },
        tabBarStyle: { borderTopColor: colors.line, height: 64, paddingBottom: 8, paddingTop: 6 }
      }}
    >
      <Tabs.Screen
        name="dashboard"
        options={{
          title: 'Rutas',
          tabBarIcon: ({ color, size }) => <Feather name="book-open" color={color} size={size} />
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Perfil',
          tabBarIcon: ({ color, size }) => <Feather name="user" color={color} size={size} />
        }}
      />
      <Tabs.Screen name="routes/new" options={{ href: null, title: 'Nueva ruta' }} />
      <Tabs.Screen name="routes/[id]" options={{ href: null, title: 'Ruta' }} />
      <Tabs.Screen name="lessons/[id]" options={{ href: null, title: 'Lección' }} />
    </Tabs>
  );
}
