import { View, StyleSheet, type ViewStyle, type StyleProp } from 'react-native';

import { useAppTheme } from '@/theme/ThemeContext';
import { useBrutalistStyles } from '@/theme/brutalist';
import { Spacing } from '@/theme/spacing';

type CardProps = { children: React.ReactNode; style?: StyleProp<ViewStyle>; variant?: 'default' | 'brutal' | 'qa3da' };

export function Card({ children, style, variant = 'default' }: CardProps) {
  const { theme } = useAppTheme();
  const brutal = useBrutalistStyles();

  if (variant === 'brutal') {
    return <View style={[brutal.cardBrutal, style]}>{children}</View>;
  }

  if (variant === 'qa3da') {
    return <View style={[brutal.qa3daCard, style]}>{children}</View>;
  }

  const shadow = theme.shadows.card;
  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: theme.card,
          borderColor: theme.ink,
          borderRadius: theme.radiusScale.sm,
          borderWidth: theme.borderWidth.thin,
          shadowColor: theme.shadows.color,
          shadowOffset: { width: shadow.offset, height: shadow.offset },
          shadowOpacity: 1,
          shadowRadius: 0,
          elevation: shadow.elevation,
        },
        style,
      ]}
    >
      {children}
    </View>
  );
}

export function CardHeader({ children, style }: CardProps) {
  return <View style={[styles.header, style]}>{children}</View>;
}
export function CardContent({ children, style }: CardProps) {
  return <View style={[styles.content, style]}>{children}</View>;
}
export function CardFooter({ children, style }: CardProps) {
  return <View style={[styles.footer, style]}>{children}</View>;
}

const styles = StyleSheet.create({
  card: { padding: Spacing.six, gap: Spacing.two },
  header: { gap: Spacing.one },
  content: { gap: Spacing.two },
  footer: { flexDirection: 'row', gap: Spacing.two, marginTop: Spacing.two },
});
