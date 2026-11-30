// Centralized typography tokens for the mobile app.
// Web source of truth: app/layout.tsx (Cairo 400/700/900, IBM Plex Mono 400/500)
// and app/globals.css (--font-sans: Cairo, --font-mono: IBM Plex Mono).

export const FontFamily = {
  sans: 'Cairo_400Regular',
  sansBold: 'Cairo_700Bold',
  sansBlack: 'Cairo_900Black',
  mono: 'IBMPlexMono_400Regular',
  monoMedium: 'IBMPlexMono_500Medium',
} as const;

export const FontWeight = {
  regular: '400',
  medium: '500',
  bold: '700',
  black: '900',
} as const;

export const FontSize = {
  xs: 10,
  sm: 12,
  base: 14,
  md: 16,
  lg: 18,
  xl: 20,
  '2xl': 24,
  '3xl': 30,
  '4xl': 36,
} as const;

export const LineHeight = {
  tight: 1.2,
  snug: 1.35,
  normal: 1.6,
  relaxed: 1.75,
  loose: 1.9,
} as const;

export const Typography = {
  display: { fontFamily: FontFamily.sansBlack, fontSize: FontSize['4xl'], lineHeight: 43 },
  h1: { fontFamily: FontFamily.sansBlack, fontSize: FontSize['3xl'], lineHeight: 36 },
  h2: { fontFamily: FontFamily.sansBlack, fontSize: FontSize['2xl'], lineHeight: 30 },
  title: { fontFamily: FontFamily.sansBold, fontSize: FontSize.xl, lineHeight: 28 },
  h3: { fontFamily: FontFamily.sansBold, fontSize: FontSize.lg, lineHeight: 26 },
  body: { fontFamily: FontFamily.sans, fontSize: FontSize.base, lineHeight: 22 },
  bodyLg: { fontFamily: FontFamily.sans, fontSize: FontSize.md, lineHeight: 26 },
  bodyBold: { fontFamily: FontFamily.sansBold, fontSize: FontSize.base, lineHeight: 22 },
  small: { fontFamily: FontFamily.sans, fontSize: FontSize.sm, lineHeight: 19 },
  smallBold: { fontFamily: FontFamily.sansBold, fontSize: FontSize.sm, lineHeight: 19 },
  caption: { fontFamily: FontFamily.sans, fontSize: FontSize.xs, lineHeight: 16 },
  label: { fontFamily: FontFamily.sansBold, fontSize: FontSize.xs, lineHeight: 18 },
  mono: { fontFamily: FontFamily.mono, fontSize: FontSize.sm, lineHeight: 19 },
  monoMedium: { fontFamily: FontFamily.monoMedium, fontSize: FontSize.sm, lineHeight: 19 },
} as const;
