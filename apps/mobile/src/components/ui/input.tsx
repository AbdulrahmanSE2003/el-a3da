import { useState } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';

import { useAppTheme } from '@/theme/ThemeContext';
import { FontFamily, FontSize } from '@/theme/typography';
import { Spacing } from '@/theme/spacing';
import { AppText } from './text';

type InputProps = {
  label?: string;
  value: string;
  onChangeText: (v: string) => void;
  placeholder?: string;
  secureTextEntry?: boolean;
  error?: string;
  disabled?: boolean;
};

export function Input({ label, value, onChangeText, placeholder, secureTextEntry, error, disabled }: InputProps) {
  const { theme } = useAppTheme();
  const [focused, setFocused] = useState(false);
  const shadow = theme.shadows.input;
  const hoverShadow = theme.shadows.buttonHover;
  const shadowColor = error ? theme.shadows.destructiveColor : theme.shadows.color;
  const offset = focused ? hoverShadow.offset : shadow.offset;

  return (
    <View style={styles.wrap}>
      {label ? <AppText variant="label" style={{ color: theme.inkSoft }}>{label}</AppText> : null}
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        secureTextEntry={secureTextEntry}
        editable={!disabled}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        accessibilityLabel={label}
        placeholderTextColor={theme.mutedForeground}
        style={[
          styles.input,
          {
            backgroundColor: disabled ? theme.muted : theme.inputBackground,
            borderColor: error ? theme.destructive : theme.ink,
            color: theme.foreground,
            borderRadius: theme.radiusScale.sm,
            borderWidth: theme.borderWidth.thin,
            shadowColor,
            shadowOffset: { width: offset, height: offset },
            shadowOpacity: 1,
            shadowRadius: 0,
            elevation: focused ? hoverShadow.elevation : shadow.elevation,
            opacity: disabled ? 0.6 : 1,
          },
        ]}
      />
      {error ? <AppText variant="caption" style={{ color: theme.destructive }}>{error}</AppText> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: Spacing.one },
  input: {
    height: 48,
    minWidth: 0,
    paddingHorizontal: Spacing.four,
    paddingVertical: Spacing.two,
    fontSize: FontSize.md,
    fontFamily: FontFamily.sansBold,
  },
});
