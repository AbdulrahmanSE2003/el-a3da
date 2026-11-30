import { useWindowDimensions, Modal, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { SymbolView } from 'expo-symbols';

import { useAppTheme } from '@/theme/ThemeContext';
import { Spacing } from '@/theme/spacing';
import type { PlatformSymbol } from '@/theme/symbols';
import { AppText } from './text';

const CLOSE_ICON: PlatformSymbol = { ios: 'xmark', android: 'close', web: 'close' };

type DialogProps = { visible: boolean; onClose: () => void; title: string; subtitle?: string; children: React.ReactNode };

export function Dialog({ visible, onClose, title, subtitle, children }: DialogProps) {
  const { theme } = useAppTheme();
  const { width } = useWindowDimensions();
  const shadow = theme.shadows.dialog;
  const cardWidth = Math.max(0, Math.min(width - Spacing.eight, 560));

  return (
    <Modal visible={visible} animationType="slide" transparent onRequestClose={onClose} accessibilityViewIsModal>
      <View style={[styles.overlay, { backgroundColor: theme.overlay }]}>
        <View
          style={[
            styles.card,
            {
              width: cardWidth,
              backgroundColor: theme.paper,
              borderColor: theme.ink,
              borderRadius: theme.radiusScale.xxl,
              borderWidth: theme.borderWidth.thin,
              shadowColor: theme.shadows.color,
              shadowOffset: { width: shadow.offset, height: shadow.offset },
              shadowOpacity: 1,
              shadowRadius: 0,
              elevation: shadow.elevation,
            },
          ]}
        >
          <View style={[styles.header, { borderBottomColor: theme.ink, backgroundColor: theme.paper }]}>
            <AppText variant="h3" style={{ color: theme.ink }}>{title}</AppText>
            {subtitle ? <AppText variant="small" style={{ color: theme.inkSoft }}>{subtitle}</AppText> : null}
            <Pressable onPress={onClose} accessibilityRole="button" accessibilityLabel="إغلاق" style={styles.close}>
              <SymbolView name={CLOSE_ICON} size={18} tintColor={theme.ink} />
            </Pressable>
          </View>
          <ScrollView contentContainerStyle={styles.body}>{children}</ScrollView>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: { flex: 1, justifyContent: 'flex-end', alignItems: 'center' },
  card: { maxHeight: '85%', overflow: 'hidden' },
  header: { padding: Spacing.five, borderBottomWidth: 2, gap: Spacing.one, position: 'relative' },
  close: { position: 'absolute', top: Spacing.four, insetInlineStart: Spacing.four, width: 32, height: 32, alignItems: 'center', justifyContent: 'center' },
  body: { padding: Spacing.four, gap: Spacing.three },
});
