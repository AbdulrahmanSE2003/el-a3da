import { Pressable, StyleSheet, View } from 'react-native';

import { useAppTheme } from '@/theme/ThemeContext';
import { Spacing } from '@/theme/spacing';
import { Typography } from '@/theme/typography';
import { AppText } from './text';

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'destructive';
type ButtonSize = 'sm' | 'md' | 'lg';

type ButtonProps = {
  title: string;
  onPress?: () => void;
  variant?: ButtonVariant;
  size?: ButtonSize;
  disabled?: boolean;
  icon?: React.ReactNode;
};

const VARIANT_COLORS: Record<ButtonVariant, (theme: ReturnType<typeof useAppTheme>['theme']) => { bg: string; fg: string; border: string }> = {
  primary: (theme) => ({ bg: theme.primary, fg: theme.primaryForeground, border: theme.ink }),
  secondary: (theme) => ({ bg: theme.steam, fg: theme.foreground, border: theme.ink }),
  outline: (theme) => ({ bg: theme.paper, fg: theme.foreground, border: theme.ink }),
  ghost: (theme) => ({ bg: 'transparent', fg: theme.inkSoft, border: 'transparent' }),
  destructive: (theme) => ({ bg: theme.destructive, fg: theme.destructiveForeground, border: theme.ink }),
};

const SIZE_STYLES = {
  sm: { height: 40, paddingHorizontal: Spacing.four, variant: 'smallBold' as const },
  md: { height: 48, paddingHorizontal: Spacing.six, variant: 'bodyBold' as const },
  lg: { height: 56, paddingHorizontal: Spacing.eight, variant: 'title' as const },
};

export function Button({ title, onPress, variant = 'primary', size = 'md', disabled, icon }: ButtonProps) {
  const { theme } = useAppTheme();
  const colors = VARIANT_COLORS[variant](theme);
  const sizeStyle = SIZE_STYLES[size];
  const shadow = theme.shadows.button;
  const pressedShadow = theme.shadows.pressed;

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      style={({ pressed }) => [
        styles.base,
        {
          height: sizeStyle.height,
          paddingHorizontal: sizeStyle.paddingHorizontal,
          backgroundColor: colors.bg,
          borderColor: colors.border,
          borderRadius: theme.radiusScale.sm,
          borderWidth: variant === 'ghost' ? 0 : theme.borderWidth.thin,
          shadowColor: variant === 'ghost' ? 'transparent' : theme.shadows.color,
          shadowOffset: { width: shadow.offset, height: shadow.offset },
          shadowOpacity: variant === 'ghost' ? 0 : 1,
          shadowRadius: 0,
          elevation: variant === 'ghost' ? 0 : shadow.elevation,
          opacity: disabled ? 0.5 : 1,
        },
        pressed && !disabled && {
          transform: [
            { translateX: pressedShadow.offset },
            { translateY: pressedShadow.offset },
          ],
          shadowColor: 'transparent',
          shadowOpacity: 0,
          elevation: pressedShadow.elevation,
        },
      ]}
    >
      <View style={styles.content}>
        {icon}
        <AppText variant={sizeStyle.variant} style={[styles.label, { color: colors.fg }]}>{title}</AppText>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
  },
  label: {
    ...Typography.bodyBold,
  },
});
