import { View, type ViewProps } from 'react-native';

import { ThemeColor } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { useAppTheme } from '@/theme/ThemeContext';

export type ThemedViewProps = ViewProps & {
  lightColor?: string;
  darkColor?: string;
  type?: ThemeColor;
};

/** Legacy-compatible wrapper that resolves colors from the unified theme. */
export function ThemedView({ style, lightColor, darkColor, type = 'background', ...otherProps }: ThemedViewProps) {
  const theme = useTheme();
  const { colorScheme } = useAppTheme();
  const override = colorScheme === 'dark' ? darkColor : lightColor;

  return <View style={[{ backgroundColor: override ?? theme[type] ?? theme.background }, style]} {...otherProps} />;
}
