import { zodResolver } from '@hookform/resolvers/zod';
import { router } from 'expo-router';
import { Controller, useForm } from 'react-hook-form';
import { KeyboardAvoidingView, Platform, Text, TextInput } from 'react-native';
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
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.screen}>
      <Text style={styles.title}>Crear cuenta</Text>
      <Controller control={control} name="email" render={({ field, fieldState }) => (
        <>
          <TextInput autoCapitalize="none" keyboardType="email-address" placeholder="correo@dominio.com" style={styles.input} value={field.value} onBlur={field.onBlur} onChangeText={field.onChange} />
          {fieldState.error ? <Text style={styles.error}>{fieldState.error.message}</Text> : null}
        </>
      )} />
      <Controller control={control} name="password" render={({ field, fieldState }) => (
        <>
          <TextInput placeholder="Mínimo 8, mayúscula, número y símbolo" secureTextEntry style={styles.input} value={field.value} onBlur={field.onBlur} onChangeText={field.onChange} />
          {fieldState.error ? <Text style={styles.error}>{fieldState.error.message}</Text> : null}
        </>
      )} />
      <Button title="Registrar" loading={formState.isSubmitting} onPress={onSubmit} />
      <Button title="Ya tengo cuenta" secondary onPress={() => router.replace('/login')} />
    </KeyboardAvoidingView>
  );
}
