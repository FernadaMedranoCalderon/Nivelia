import { router } from 'expo-router';
import { Text, View } from 'react-native';
import { Button } from '../src/components/Button';
import { useAuthStore } from '../src/stores/auth-store';
import { styles } from '../src/ui/styles';

export default function ProfileScreen() {
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);
  return (
    <View style={styles.screen}>
      <Text style={styles.title}>Perfil</Text>
      <Text style={styles.text}>{user?.email}</Text>
      <Button title="Cerrar sesión" onPress={async () => {
        await logout();
        router.replace('/login');
      }} />
    </View>
  );
}
