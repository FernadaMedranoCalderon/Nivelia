import { ActivityIndicator, Pressable, Text } from 'react-native';
import { styles } from '../ui/styles';

type Props = {
  title: string;
  onPress?: () => void;
  loading?: boolean;
  secondary?: boolean;
  disabled?: boolean;
};

export function Button({ title, onPress, loading, secondary, disabled }: Props) {
  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled || loading}
      onPress={onPress}
      style={[styles.button, secondary && styles.buttonSecondary, disabled && { opacity: 0.55 }]}
    >
      {loading ? <ActivityIndicator color={secondary ? '#17212b' : '#ffffff'} /> : <Text style={secondary ? styles.buttonSecondaryText : styles.buttonText}>{title}</Text>}
    </Pressable>
  );
}
