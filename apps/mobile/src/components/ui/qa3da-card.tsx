import { StyleSheet, View } from 'react-native';

import { useAppTheme } from '@/theme/ThemeContext';
import { useBrutalistStyles } from '@/theme/brutalist';
import { Spacing } from '@/theme/spacing';
import { AppText } from './text';

type Qa3daCardProps = {
  id?: string;
  text: string;
  badgeLabel?: string;
  category?: string;
};

export function Qa3daCard({ id, text, badgeLabel = 'موضوع', category }: Qa3daCardProps) {
  const { theme } = useAppTheme();
  const brutal = useBrutalistStyles();

  return (
    <View style={brutal.qa3daCard}>
      <View style={[styles.innerBorder, { borderColor: `${theme.inkSoft}CC`, borderRadius: theme.radiusScale.md }]} />
      {id ? <AppText variant="caption" mono style={[styles.cornerId, { color: `${theme.inkSoft}66` }]}>{id}</AppText> : null}
      <View style={brutal.badgePill}>
        {category ? <AppText variant="label" mono style={{ color: `${theme.primary}B3` }}>{category}</AppText> : null}
      </View>
      <AppText variant="h3" style={[styles.mainText, { color: theme.ink }]}>{text}</AppText>
      <View style={styles.footer}>
        <AppText variant="small" style={{ color: `${theme.inkGlow}BF` }}>{badgeLabel}</AppText>
        <View style={brutal.cardDivider}>
          <AppText variant="caption" mono style={brutal.cardDividerText}>──────</AppText>
          <AppText variant="caption" mono style={brutal.cardDividerText}>❖</AppText>
          <AppText variant="caption" mono style={brutal.cardDividerText}>──────</AppText>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  innerBorder: { position: 'absolute', top: 14, left: 14, right: 14, bottom: 14, borderWidth: 2 },
  cornerId: { position: 'absolute', top: 20, insetInlineEnd: 20 },
  mainText: { textAlign: 'center', letterSpacing: -0.3 },
  footer: { alignItems: 'center', gap: Spacing.one, marginTop: Spacing.four },
});
