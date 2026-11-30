import { StyleSheet, View } from 'react-native';

import { useAppTheme } from '@/theme/ThemeContext';
import { Spacing } from '@/theme/spacing';
import { AppText } from './text';

type BadgeProps = {
  label: string;
  color?: string;
  mono?: boolean;
};

export function Badge({ label, color, mono }: BadgeProps) {
  const { theme } = useAppTheme();
  const accent = color ?? theme.primary;
  const shadow = theme.shadows.badge;

  return (
    <View
      style={[
        styles.badge,
        {
          backgroundColor: `${accent}14`,
          borderColor: accent,
          borderRadius: theme.radiusScale.sm,
          borderWidth: theme.borderWidth.thin,
          shadowColor: theme.shadows.color,
          shadowOffset: { width: shadow.offset, height: shadow.offset },
          shadowOpacity: 1,
          shadowRadius: 0,
          elevation: shadow.elevation,
        },
      ]}
    >
      <AppText variant="smallBold" mono={mono} style={[styles.label, { color: accent }]}>{label}</AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    height: 24,
    paddingHorizontal: Spacing.three,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: { fontSize: 10 },
});
