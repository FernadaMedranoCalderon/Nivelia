import { router } from 'expo-router';
import { Text, View } from 'react-native';
import { Button } from '../../src/components/Button';
import { useAuthStore } from '../../src/stores/auth-store';
import { styles } from '../../src/ui/styles';

export default function ProfileScreen() {
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);
  return (
    <View style={styles.screen}>
      <View style={styles.sectionHeader}>
        <View>
          <Text style={styles.kicker}>Cuenta</Text>
          <Text style={styles.title} accessibilityRole="header">Perfil</Text>
        </View>
      </View>
      <View style={styles.card}>
        <Text style={styles.label}>Correo electrónico</Text>
        <Text style={styles.text} accessibilityLabel={`Correo electrónico: ${user?.email ?? ''}`}>{user?.email}</Text>
      </View>
      <Button
        title="Cerrar sesión"
        accessibilityHint="Cierra tu sesión actual y vuelve a la pantalla de inicio"
        onPress={async () => {
          await logout();
          router.replace('/login');
        }}
      />
    </View>
  );
}
