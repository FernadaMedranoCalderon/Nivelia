import { zodResolver } from '@hookform/resolvers/zod';
import * as DocumentPicker from 'expo-document-picker';
import { router } from 'expo-router';
import { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { KeyboardAvoidingView, Platform, ScrollView, Switch, Text, TextInput, View } from 'react-native';
import type { CreateRouteInput } from '@nivelia/shared';
import { api, apiErrorMessage } from '../../../src/api/client';
import { Button } from '../../../src/components/Button';
import { createRouteSchema, sourceSchema } from '../../../src/schemas/forms';
import { useRouteDraftStore } from '../../../src/stores/route-draft-store';
import { styles } from '../../../src/ui/styles';

type CreatedRoute = { id: string };

export default function NewRouteScreen() {
  const draft = useRouteDraftStore();
  const [url, setUrl] = useState('');
  const [source, setSource] = useState<{ kind: 'FILE' | 'URL'; originalName?: string; sizeBytes?: number; mimeType?: string; url?: string } | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const { control, handleSubmit, setValue, watch, formState } = useForm<CreateRouteInput>({
    resolver: zodResolver(createRouteSchema),
    defaultValues: { objectives: draft.objectives, instructions: draft.instructions, withoutSources: draft.withoutSources }
  });
  const withoutSources = watch('withoutSources');

  const pickFile = async () => {
    setError(null);
    const result = await DocumentPicker.getDocumentAsync({
      type: [
        'application/pdf',
        'application/msword',
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        'application/vnd.openxmlformats-officedocument.presentationml.presentation'
      ],
      copyToCacheDirectory: false
    });
    if (result.canceled) return;
    const asset = result.assets[0];
    const candidate = { kind: 'FILE' as const, originalName: asset.name, sizeBytes: asset.size ?? 0, mimeType: asset.mimeType };
    const parsed = sourceSchema.safeParse(candidate);
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? 'Archivo inválido.');
      return;
    }
    setSource(candidate);
    setUploadProgress(100);
  };

  const attachUrl = () => {
    const candidate = { kind: 'URL' as const, url };
    const parsed = sourceSchema.safeParse(candidate);
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? 'URL inválida.');
      return;
    }
    setSource(candidate);
    setUploadProgress(100);
  };

  const onSubmit = handleSubmit(async (values) => {
    setError(null);
    draft.setDraft(values);
    try {
      const { data: route } = await api.post<CreatedRoute>('/routes', values);
      if (!values.withoutSources && source) {
        await api.post(`/routes/${route.id}/sources`, source);
      }
      await api.post(`/routes/${route.id}/generate`);
      draft.reset();
      router.replace(`/routes/${route.id}`);
    } catch (err) {
      setError(apiErrorMessage(err));
    }
  });

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.page}>
      <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={styles.screen}>
        <Text style={styles.title} accessibilityRole="header">Nueva ruta</Text>
        <Text style={styles.muted}>Define el objetivo, agrega una fuente si la tienes y genera una ruta lista para estudiar.</Text>
        <Controller control={control} name="objectives" render={({ field, fieldState }) => (
          <View style={styles.field}>
            <Text style={styles.label}>Objetivo</Text>
            <TextInput
              placeholder="Ej. Aprender derivadas para resolver problemas básicos"
              accessibilityLabel="Objetivos de la ruta"
              style={styles.input}
              value={field.value}
              onBlur={() => {
                field.onBlur();
                draft.setDraft({ objectives: field.value });
              }}
              onChangeText={(value) => {
                field.onChange(value);
                draft.setDraft({ objectives: value });
              }}
            />
            {fieldState.error ? <Text style={styles.error} accessibilityRole="alert">{fieldState.error.message}</Text> : null}
          </View>
        )} />
        <Controller control={control} name="instructions" render={({ field, fieldState }) => (
          <View style={styles.field}>
            <Text style={styles.label}>Instrucciones</Text>
            <TextInput
              placeholder="Ej. Quiero explicaciones breves, ejemplos y preguntas cerradas."
              multiline
              maxLength={1000}
              accessibilityLabel="Instrucciones para la ruta"
              style={[styles.input, styles.textArea]}
              value={field.value}
              onBlur={() => {
                field.onBlur();
                draft.setDraft({ instructions: field.value });
              }}
              onChangeText={(value) => {
                field.onChange(value);
                draft.setDraft({ instructions: value });
              }}
            />
            {fieldState.error ? <Text style={styles.error} accessibilityRole="alert">{fieldState.error.message}</Text> : null}
          </View>
        )} />
        <View style={styles.row}>
          <Text style={styles.text}>Configurar sin fuentes</Text>
          <Switch
            value={withoutSources}
            accessibilityLabel="Configurar sin fuentes"
            onValueChange={(value) => {
              setValue('withoutSources', value);
              draft.setDraft({ withoutSources: value });
            }}
          />
        </View>
        {!withoutSources ? (
          <View style={styles.card}>
            <Text style={styles.h2}>Fuente de estudio</Text>
            <Button title="Seleccionar archivo" secondary onPress={pickFile} accessibilityHint="Elige un archivo PDF, DOCX, DOC o PPTX" />
            <TextInput placeholder="https://youtube.com/..., https://tiktok.com/... o web" accessibilityLabel="URL de fuente" style={styles.input} value={url} onChangeText={setUrl} autoCapitalize="none" />
            <Button title="Agregar URL" secondary onPress={attachUrl} accessibilityHint="Agrega la URL como fuente de aprendizaje" />
            {source ? <Text style={styles.muted} accessibilityRole="text" accessibilityLabel={`Fuente lista: ${source.originalName ?? source.url}`}>Fuente lista · {uploadProgress}% · {source.originalName ?? source.url}</Text> : null}
          </View>
        ) : null}
        {error ? <Text style={styles.error} accessibilityRole="alert">{error}</Text> : null}
        <Button title="Generar ruta" loading={formState.isSubmitting} disabled={!withoutSources && !source} onPress={onSubmit} accessibilityHint="Genera la ruta de aprendizaje usando inteligencia artificial" />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
