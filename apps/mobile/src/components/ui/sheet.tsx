import { useWindowDimensions, Modal, Pressable, StyleSheet, View } from 'react-native';

import { useAppTheme } from '@/theme/ThemeContext';
import { MAX_CONTENT_WIDTH, Spacing } from '@/theme/spacing';
import { AppText } from './text';

type SheetProps = { visible: boolean; onClose: () => void; title?: string; children: React.ReactNode };

export function Sheet({ visible, onClose, title, children }: SheetProps) {
  const { theme } = useAppTheme();
  const { width } = useWindowDimensions();
  const sheetWidth = Math.max(0, Math.min(width, MAX_CONTENT_WIDTH));

  return (
    <Modal visible={visible} animationType="slide" transparent onRequestClose={onClose} accessibilityViewIsModal>
      <Pressable style={[styles.backdrop, { backgroundColor: theme.overlay }]} onPress={onClose} accessibilityLabel="إغلاق" />
      <View
        style={[
          styles.sheet,
          {
            width: sheetWidth,
            backgroundColor: theme.paper,
            borderColor: theme.ink,
            borderTopLeftRadius: theme.radiusScale.xxl,
            borderTopRightRadius: theme.radiusScale.xxl,
          },
        ]}
      >
        <View style={[styles.handle, { backgroundColor: theme.border }]} />
        {title ? <AppText variant="h3" style={{ color: theme.ink }}>{title}</AppText> : null}
        {children}
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: { ...StyleSheet.absoluteFill },
  sheet: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    alignSelf: 'center',
    borderTopWidth: 2,
    borderLeftWidth: 2,
    borderRightWidth: 2,
    padding: Spacing.five,
    gap: Spacing.three,
    maxHeight: '70%',
  },
  handle: { width: 40, height: 4, borderRadius: 2, alignSelf: 'center' },
});
