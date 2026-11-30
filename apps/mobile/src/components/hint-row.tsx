import type { ReactNode } from 'react';
import { View, StyleSheet } from 'react-native';

import { AppText } from '@/components/ui/text';
import { useAppTheme } from '@/theme/ThemeContext';
import { Spacing } from '@/theme/spacing';

type HintRowProps = {
  title?: string;
  hint?: ReactNode;
};

export function HintRow({ title = 'Try editing', hint = 'app/index.tsx' }: HintRowProps) {
  const { theme } = useAppTheme();
  return (
    <View style={styles.stepRow}>
      <AppText variant="small" style={{ color: theme.foreground }}>{title}</AppText>
      <View style={[styles.codeSnippet, { backgroundColor: theme.muted, borderRadius: theme.radiusScale.md }]}>
        <AppText variant="mono" style={{ color: theme.mutedForeground }}>{hint}</AppText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  stepRow: { flexDirection: 'row', justifyContent: 'space-between' },
  codeSnippet: { paddingVertical: Spacing.one, paddingHorizontal: Spacing.two },
});
