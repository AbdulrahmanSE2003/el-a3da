import { version } from 'expo/package.json';
import { Image, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/text';
import { useAppTheme } from '@/theme/ThemeContext';
import { Spacing } from '@/theme/spacing';

export function WebBadge() {
  const { theme, colorScheme } = useAppTheme();

  return (
    <View style={styles.container}>
      <AppText variant="mono" style={{ color: theme.mutedForeground, textAlign: 'center' }}>v{version}</AppText>
      <Image
        source={
          colorScheme === 'dark'
            ? require('@/assets/images/expo-badge-white.png')
            : require('@/assets/images/expo-badge.png')
        }
        style={styles.badgeImage}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: Spacing.five, alignItems: 'center', gap: Spacing.two },
  badgeImage: { width: 123, aspectRatio: 123 / 24 },
});
