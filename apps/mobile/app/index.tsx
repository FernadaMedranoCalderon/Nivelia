import { Link, router } from 'expo-router';
import { ScrollView, Text, View } from 'react-native';
import { Button } from '../src/components/Button';
import { useAuthStore } from '../src/stores/auth-store';
import { styles } from '../src/ui/styles';

export default function Index() {
  const token = useAuthStore((state) => state.token);

  return (
    <ScrollView style={styles.page} contentContainerStyle={styles.landingContent}>
      <View style={styles.hero}>
        <Text style={styles.kicker}>Aprendizaje guiado con IA</Text>
        <Text style={styles.heroTitle}>Nivelia</Text>
        <Text style={styles.heroText}>
          Convierte tus objetivos, instrucciones y fuentes de estudio en rutas cortas con lecciones, actividades y evaluación básica.
        </Text>
      </View>

      <View style={styles.featureGrid}>
        <View style={styles.featureItem}>
          <Text style={styles.featureTitle}>Rutas claras</Text>
          <Text style={styles.muted}>Organiza lo que quieres aprender en pasos pequeños y medibles.</Text>
        </View>
        <View style={styles.featureItem}>
          <Text style={styles.featureTitle}>Fuentes o modo libre</Text>
          <Text style={styles.muted}>Parte desde archivos, enlaces o una configuración sin fuentes.</Text>
        </View>
        <View style={styles.featureItem}>
          <Text style={styles.featureTitle}>Progreso visible</Text>
          <Text style={styles.muted}>Marca lecciones, responde evaluaciones y continúa donde te quedaste.</Text>
        </View>
      </View>

      <View style={styles.actionGroup}>
        <Button title={token ? 'Ir a mis rutas' : 'Iniciar sesión'} onPress={() => router.push(token ? '/dashboard' : '/login')} />
        {!token ? <Button title="Crear cuenta" secondary onPress={() => router.push('/register')} /> : null}
      </View>

      {!token ? (
        <Text style={styles.centerMuted}>
          También puedes entrar con <Link href="/login" style={styles.link}>demo@nivelia.local</Link>.
        </Text>
      ) : null}
    </ScrollView>
  );
}
