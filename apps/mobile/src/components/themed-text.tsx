import type { TextProps } from 'react-native';

import { AppText } from '@/components/ui/text';
import { ThemeColor } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export type ThemedTextProps = TextProps & {
  type?: 'default' | 'title' | 'small' | 'smallBold' | 'subtitle' | 'link' | 'linkPrimary' | 'code';
  themeColor?: ThemeColor;
};

const VARIANTS = {
  default: 'body',
  title: 'display',
  small: 'small',
  smallBold: 'smallBold',
  subtitle: 'h2',
  link: 'bodyBold',
  linkPrimary: 'bodyBold',
  code: 'mono',
} as const;

/** Legacy-compatible wrapper that now renders through the unified AppText. */
export function ThemedText({ style, type = 'default', themeColor = 'text', ...rest }: ThemedTextProps) {
  const theme = useTheme();
  const color = theme[themeColor] ?? theme.foreground;
  return (
    <AppText
      {...rest}
      variant={VARIANTS[type]}
      mono={type === 'code'}
      style={[type === 'link' || type === 'linkPrimary' ? { textDecorationLine: 'underline' } : null, { color }, style]}
    />
  );
}
