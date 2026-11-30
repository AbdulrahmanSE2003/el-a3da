import { Pressable, StyleSheet } from 'react-native';
import { SymbolView } from 'expo-symbols';

import { useAppTheme } from '@/theme/ThemeContext';
import type { PlatformSymbol } from '@/theme/symbols';

type IconButtonProps = {
  name: PlatformSymbol;
  onPress?: () => void;
  size?: number;
  tintColor?: string;
  disabled?: boolean;
};

export function IconButton({ name, onPress, size = 20, tintColor, disabled }: IconButtonProps) {
  const { theme } = useAppTheme();
  const color = tintColor ?? theme.foreground;

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      style={({ pressed }) => [
        styles.base,
        {
          backgroundColor: theme.paper,
          borderColor: theme.ink,
          borderRadius: theme.radiusScale.sm,
          borderWidth: theme.borderWidth.hairline,
          opacity: disabled ? 0.5 : pressed ? 0.7 : 1,
        },
      ]}
    >
      <SymbolView name={name} size={size} tintColor={color} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: { width: 40, height: 40, alignItems: 'center', justifyContent: 'center' },
});
