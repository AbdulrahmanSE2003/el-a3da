import { Pressable, StyleSheet, View } from 'react-native';
import { SymbolView } from 'expo-symbols';

import { useAppTheme } from '@/theme/ThemeContext';
import { Spacing } from '@/theme/spacing';
import type { PlatformSymbol } from '@/theme/symbols';
import { AppText } from './text';

const CHECK_ICON: PlatformSymbol = { ios: 'checkmark', android: 'check', web: 'check' };

type CheckboxProps = { checked: boolean; onCheckedChange: (v: boolean) => void; label?: string; disabled?: boolean };

export function Checkbox({ checked, onCheckedChange, label, disabled }: CheckboxProps) {
  const { theme } = useAppTheme();
  return (
    <Pressable
      onPress={() => !disabled && onCheckedChange(!checked)}
      disabled={disabled}
      accessibilityRole="checkbox"
      accessibilityState={{ checked, disabled: !!disabled }}
      style={styles.row}
    >
      <View
        style={[
          styles.box,
          {
            borderColor: theme.ink,
            backgroundColor: checked ? theme.primary : theme.inputBackground,
            borderRadius: theme.radiusScale.sm,
            borderWidth: theme.borderWidth.thin,
            opacity: disabled ? 0.5 : 1,
          },
        ]}
      >
        {checked ? <SymbolView name={CHECK_ICON} size={12} tintColor={theme.primaryForeground} /> : null}
      </View>
      {label ? (
        <AppText variant="small" style={{ color: theme.foreground, opacity: disabled ? 0.5 : 1 }}>{label}</AppText>
      ) : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: Spacing.two },
  box: { width: 20, height: 20, alignItems: 'center', justifyContent: 'center' },
});
