import { zodResolver } from '@hookform/resolvers/zod';
import { Link, router } from 'expo-router';
import { Controller, useForm } from 'react-hook-form';
import { KeyboardAvoidingView, Platform, Text, TextInput } from 'react-native';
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
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.screen}>
      <Text style={styles.title}>Nivelia</Text>
      <Text style={styles.muted}>Ingresa para continuar tus rutas.</Text>
      <Controller control={control} name="email" render={({ field, fieldState }) => (
        <>
          <TextInput autoCapitalize="none" keyboardType="email-address" placeholder="correo@dominio.com" style={styles.input} value={field.value} onBlur={field.onBlur} onChangeText={field.onChange} />
          {fieldState.error ? <Text style={styles.error}>{fieldState.error.message}</Text> : null}
        </>
      )} />
      <Controller control={control} name="password" render={({ field, fieldState }) => (
        <>
          <TextInput placeholder="Contraseña" secureTextEntry style={styles.input} value={field.value} onBlur={field.onBlur} onChangeText={field.onChange} />
          {fieldState.error ? <Text style={styles.error}>{fieldState.error.message}</Text> : null}
        </>
      )} />
      <Button title="Iniciar sesión" loading={formState.isSubmitting} onPress={onSubmit} />
      <Link href="/register" style={styles.muted}>Crear cuenta</Link>
    </KeyboardAvoidingView>
  );
}
