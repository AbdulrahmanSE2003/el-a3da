import { Text as RNText, type TextProps } from 'react-native';

import { useAppTheme } from '@/theme/ThemeContext';
import { FontFamily, Typography } from '@/theme/typography';

type Variant = keyof typeof Typography;

type AppTextProps = TextProps & {
  variant?: Variant;
  /** Force IBM Plex Mono for technical content. */
  mono?: boolean;
};

/**
 * Single text primitive for every non-decorative string in the app.
 * Cairo is the default; IBM Plex Mono is opt-in for stamps, IDs, versions and
 * other technical content. `includeFontPadding` prevents Arabic clipping.
 */
export function AppText({ variant = 'body', mono, style, ...props }: AppTextProps) {
  const { theme } = useAppTheme();
  const base = Typography[variant] as { fontFamily?: string; fontSize?: number; lineHeight?: number };
  const fontFamily = mono ? FontFamily.mono : base.fontFamily ?? FontFamily.sans;
  const lineHeight = base.lineHeight ?? Math.round((base.fontSize ?? 14) * 1.6);

  return (
    <RNText
      {...props}
      style={[
        base,
        {
          fontFamily,
          color: theme.foreground,
          lineHeight,
          includeFontPadding: true,
          // Technical strings stay LTR; Arabic UI inherits the app's RTL root.
          ...(mono ? { direction: 'ltr' as const, textAlign: 'left' as const } : null),
        },
        style,
      ]}
    />
  );
}

export { AppText as Text };
