import { zodResolver } from '@hookform/resolvers/zod';
import { Link, router } from 'expo-router';
import { Controller, useForm } from 'react-hook-form';
import { KeyboardAvoidingView, Platform, ScrollView, Text, TextInput, View } from 'react-native';
import type { LoginInput } from '@nivelia/shared';
import { Button } from '../src/components/Button';
import { apiErrorMessage } from '../src/api/client';
import { useAuthStore } from '../src/stores/auth-store';
import { loginSchema } from '../src/schemas/forms';
import { styles } from '../src/ui/styles';

export default function LoginScreen() {
  const login = useAuthStore((state) => state.login);
  const { control, handleSubmit, setError, formState } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' }
  });

  const onSubmit = handleSubmit(async (values) => {
    try {
      await login(values.email, values.password);
      router.replace('/dashboard');
    } catch (error) {
      setError('password', { message: apiErrorMessage(error) });
    }
  });

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.page}>
      <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={styles.authContent}>
        <View style={styles.authHeader}>
          <Text style={styles.kicker}>Bienvenido de nuevo</Text>
          <Text style={styles.title}>Inicia sesión</Text>
          <Text style={styles.muted}>Continúa tus rutas, revisa tu progreso y crea nuevas lecciones.</Text>
        </View>

        <View style={styles.formGroup}>
          <Controller control={control} name="email" render={({ field, fieldState }) => (
            <View style={styles.field}>
              <Text style={styles.label}>Correo electrónico</Text>
              <TextInput autoCapitalize="none" autoCorrect={false} keyboardType="email-address" placeholder="correo@dominio.com" accessibilityLabel="Correo electrónico" style={styles.input} value={field.value} onBlur={field.onBlur} onChangeText={field.onChange} />
              {fieldState.error ? <Text style={styles.error} accessibilityRole="alert">{fieldState.error.message}</Text> : null}
            </View>
          )} />
          <Controller control={control} name="password" render={({ field, fieldState }) => (
            <View style={styles.field}>
              <Text style={styles.label}>Contraseña</Text>
              <TextInput placeholder="Tu contraseña" secureTextEntry accessibilityLabel="Contraseña" style={styles.input} value={field.value} onBlur={field.onBlur} onChangeText={field.onChange} />
              {fieldState.error ? <Text style={styles.error} accessibilityRole="alert">{fieldState.error.message}</Text> : null}
            </View>
          )} />
        </View>

        <Button title="Iniciar sesión" loading={formState.isSubmitting} onPress={onSubmit} />
        <Text style={styles.centerMuted}>¿No tienes cuenta? <Link href="/register" style={styles.link}>Crear cuenta</Link></Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
