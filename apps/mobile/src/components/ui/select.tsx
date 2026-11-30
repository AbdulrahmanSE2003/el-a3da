import { useState } from 'react';
import { useWindowDimensions, Modal, Pressable, ScrollView, StyleSheet, View } from 'react-native';

import { useAppTheme } from '@/theme/ThemeContext';
import { Spacing } from '@/theme/spacing';
import { AppText } from './text';

type SelectProps = {
  value: string;
  options: { label: string; value: string }[];
  onChange: (v: string) => void;
  placeholder?: string;
  disabled?: boolean;
};

export function Select({ value, options, onChange, placeholder, disabled }: SelectProps) {
  const { theme } = useAppTheme();
  const { width } = useWindowDimensions();
  const [open, setOpen] = useState(false);
  const selected = options.find((o) => o.value === value);
  const shadow = theme.shadows.button;
  const menuWidth = Math.max(0, Math.min(width - Spacing.eight, 560));

  return (
    <>
      <Pressable
        onPress={() => !disabled && setOpen(true)}
        disabled={disabled}
        accessibilityRole="button"
        accessibilityLabel={selected ? selected.label : placeholder}
        style={[
          styles.trigger,
          {
            height: 48,
            backgroundColor: disabled ? theme.muted : theme.inputBackground,
            borderColor: theme.ink,
            borderRadius: theme.radiusScale.sm,
            borderWidth: theme.borderWidth.thin,
            shadowColor: theme.shadows.color,
            shadowOffset: { width: shadow.offset, height: shadow.offset },
            shadowOpacity: 1,
            shadowRadius: 0,
            elevation: shadow.elevation,
            opacity: disabled ? 0.6 : 1,
          },
        ]}
      >
        <AppText variant="bodyBold" style={{ color: selected ? theme.foreground : theme.mutedForeground }}>
          {selected ? selected.label : (placeholder ?? 'اختر...')}
        </AppText>
      </Pressable>
      <Modal visible={open} transparent animationType="fade" onRequestClose={() => setOpen(false)}>
        <Pressable style={[styles.backdrop, { backgroundColor: theme.overlay }]} onPress={() => setOpen(false)} accessibilityLabel="إغلاق" />
        <View
          style={[
            styles.menu,
            {
              width: menuWidth,
              backgroundColor: theme.paper,
              borderColor: theme.ink,
              borderRadius: theme.radiusScale.sm,
              borderWidth: theme.borderWidth.thin,
            },
          ]}
        >
          <ScrollView>
            {options.map((o) => (
              <Pressable
                key={o.value}
                onPress={() => { onChange(o.value); setOpen(false); }}
                style={[styles.option, { borderBottomColor: theme.border }]}
              >
                <AppText
                  variant={o.value === value ? 'bodyBold' : 'body'}
                  style={{ color: o.value === value ? theme.primary : theme.foreground }}
                >
                  {o.label}
                </AppText>
              </Pressable>
            ))}
          </ScrollView>
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  trigger: { justifyContent: 'center', paddingHorizontal: Spacing.four },
  backdrop: { ...StyleSheet.absoluteFill },
  menu: { position: 'absolute', top: '30%', alignSelf: 'center', maxHeight: '50%', overflow: 'hidden' },
  option: { padding: Spacing.four, borderBottomWidth: 1 },
});
