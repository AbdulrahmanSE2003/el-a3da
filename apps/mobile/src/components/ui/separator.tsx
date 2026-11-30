import { StyleSheet, View } from 'react-native';

import { useAppTheme } from '@/theme/ThemeContext';

export function Separator({ vertical = false }: { vertical?: boolean }) {
  const { theme } = useAppTheme();
  return <View style={[styles.base, vertical ? styles.vertical : styles.horizontal, { backgroundColor: theme.border }]} />;
}

const styles = StyleSheet.create({
  base: {},
  horizontal: { height: 1, width: '100%' },
  vertical: { width: 1, height: '100%' },
});
