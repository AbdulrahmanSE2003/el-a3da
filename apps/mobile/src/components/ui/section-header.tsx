import { StyleSheet, View } from 'react-native';

import { useAppTheme } from '@/theme/ThemeContext';
import { Spacing } from '@/theme/spacing';
import { AppText } from './text';

type SectionHeaderProps = {
  title: string;
  subtitle?: string;
  eyebrow?: string;
};

export function SectionHeader({ title, subtitle, eyebrow }: SectionHeaderProps) {
  const { theme } = useAppTheme();
  return (
    <View style={styles.wrap}>
      {eyebrow ? <AppText variant="label" mono style={{ color: theme.primary }}>{eyebrow}</AppText> : null}
      <AppText variant="h2" style={{ color: theme.foreground }}>{title}</AppText>
      {subtitle ? <AppText variant="small" style={{ color: theme.inkSoft }}>{subtitle}</AppText> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: Spacing.one, alignItems: 'flex-start' },
});
