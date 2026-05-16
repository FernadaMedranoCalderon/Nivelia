import { StyleSheet } from 'react-native';

export const colors = {
  ink: '#17212b',
  muted: '#5c6670',
  line: '#d9e0e7',
  bg: '#f7f8fa',
  panel: '#ffffff',
  primary: '#147a73',
  primaryDark: '#0d5450',
  danger: '#b42318',
  warn: '#915930'
};

export const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg, padding: 20, gap: 14 },
  title: { fontSize: 28, fontWeight: '700', color: colors.ink },
  h2: { fontSize: 20, fontWeight: '700', color: colors.ink },
  text: { fontSize: 16, color: colors.ink, lineHeight: 23 },
  muted: { fontSize: 14, color: colors.muted, lineHeight: 20 },
  input: { borderWidth: 1, borderColor: colors.line, borderRadius: 8, padding: 12, fontSize: 16, backgroundColor: colors.panel, color: colors.ink },
  textArea: { minHeight: 110, textAlignVertical: 'top' },
  button: { minHeight: 48, borderRadius: 8, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 16 },
  buttonSecondary: { backgroundColor: colors.panel, borderWidth: 1, borderColor: colors.line },
  buttonText: { color: '#ffffff', fontSize: 16, fontWeight: '700' },
  buttonSecondaryText: { color: colors.ink, fontSize: 16, fontWeight: '700' },
  card: { backgroundColor: colors.panel, borderRadius: 8, padding: 14, gap: 8, borderWidth: 1, borderColor: colors.line },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12 },
  error: { color: colors.danger, fontSize: 13 },
  badge: { alignSelf: 'flex-start', borderRadius: 6, paddingHorizontal: 8, paddingVertical: 4, backgroundColor: '#e2f2ef', color: colors.primaryDark, fontSize: 12, overflow: 'hidden' }
});
