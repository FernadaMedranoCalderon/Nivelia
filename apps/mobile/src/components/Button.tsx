import { ActivityIndicator, Pressable, Text } from 'react-native';
import { styles } from '../ui/styles';

type Props = {
  title: string;
  onPress?: () => void;
  loading?: boolean;
  secondary?: boolean;
  disabled?: boolean;
  accessibilityHint?: string;
};

export function Button({ title, onPress, loading, secondary, disabled, accessibilityHint }: Props) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={title}
      accessibilityHint={accessibilityHint}
      accessibilityState={{ disabled: disabled || loading, busy: loading }}
      disabled={disabled || loading}
      onPress={onPress}
      style={[styles.button, secondary && styles.buttonSecondary, (disabled || loading) && { opacity: 0.55 }]}
    >
      {loading ? <ActivityIndicator color={secondary ? '#17212b' : '#ffffff'} /> : <Text style={secondary ? styles.buttonSecondaryText : styles.buttonText}>{title}</Text>}
    </Pressable>
  );
}
