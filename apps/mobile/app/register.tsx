import { zodResolver } from '@hookform/resolvers/zod';
import { Link, router } from 'expo-router';
import { Controller, useForm } from 'react-hook-form';
import { KeyboardAvoidingView, Platform, ScrollView, Text, TextInput, View } from 'react-native';
import type { RegisterInput } from '@nivelia/shared';
import { apiErrorMessage } from '../src/api/client';
import { Button } from '../src/components/Button';
import { registerSchema } from '../src/schemas/forms';
import { useAuthStore } from '../src/stores/auth-store';
import { styles } from '../src/ui/styles';

export default function RegisterScreen() {
  const register = useAuthStore((state) => state.register);
  const { control, handleSubmit, setError, formState } = useForm<RegisterInput>({
    resolver: zodResolver(registerSchema),
    defaultValues: { email: '', password: '' }
  });

  const onSubmit = handleSubmit(async (values) => {
    try {
      await register(values.email, values.password);
      router.replace('/dashboard');
    } catch (error) {
      setError('email', { message: apiErrorMessage(error) });
    }
  });

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.page}>
      <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={styles.authContent}>
        <View style={styles.authHeader}>
          <Text style={styles.kicker}>Empieza en minutos</Text>
          <Text style={styles.title}>Crea tu cuenta</Text>
          <Text style={styles.muted}>Guarda tus rutas, lecciones y progreso en un solo lugar.</Text>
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
              <TextInput placeholder="Mínimo 8 caracteres" secureTextEntry accessibilityLabel="Contraseña" style={styles.input} value={field.value} onBlur={field.onBlur} onChangeText={field.onChange} />
              <Text style={styles.helper}>Usa mayúscula, número y símbolo.</Text>
              {fieldState.error ? <Text style={styles.error} accessibilityRole="alert">{fieldState.error.message}</Text> : null}
            </View>
          )} />
        </View>

        <Button title="Crear cuenta" loading={formState.isSubmitting} onPress={onSubmit} />
        <Button title="Ya tengo cuenta" secondary onPress={() => router.replace('/login')} />
        <Text style={styles.centerMuted}>Volver a <Link href="/" style={styles.link}>Nivelia</Link></Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
