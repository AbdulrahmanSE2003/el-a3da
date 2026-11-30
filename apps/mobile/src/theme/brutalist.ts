import { StyleSheet } from 'react-native';

import { useAppTheme } from '@/theme/ThemeContext';
import { FontFamily } from '@/theme/typography';
import { Spacing } from '@/theme/spacing';
import type { AppTheme } from '@/theme/types';

/**
 * React Native equivalents of the web `card-brutal`, `watermark-num`,
 * `icon-box`, `stamp-text`, `arrow-hover`, `qa3da-card`, `badge-pill`, and
 * `card-divider` utilities from app/globals.css. Every offset, radius, border
 * and font comes from the active AppTheme token set.
 */
export function createBrutalistStyles(theme: AppTheme) {
  const { radiusScale, borderWidth, shadows } = theme;
  const hardShadow = (offset: number, elevation: number) => ({
    shadowColor: shadows.color,
    shadowOffset: { width: offset, height: offset },
    shadowOpacity: 1,
    shadowRadius: 0,
    elevation,
  });

  return StyleSheet.create({
    cardBrutal: {
      position: 'relative',
      overflow: 'hidden',
      minHeight: 96,
      borderRadius: radiusScale.md,
      borderWidth: borderWidth.thin,
      borderColor: theme.ink,
      backgroundColor: theme.paper,
      padding: Spacing.four,
      flexDirection: 'column',
      justifyContent: 'space-between',
      gap: Spacing.two,
      ...hardShadow(shadows.brutal.offset, shadows.brutal.elevation),
    },
    cardBrutalPressed: {
      transform: [
        { translateX: shadows.pressed.offset / 2 },
        { translateY: shadows.pressed.offset / 2 },
      ],
      shadowColor: 'transparent',
      shadowOpacity: 0,
      elevation: shadows.pressed.elevation,
    },
    cardBrutalHover: {
      ...hardShadow(shadows.brutalHover.offset, shadows.brutalHover.elevation),
    },
    watermarkNum: {
      position: 'absolute',
      bottom: -16,
      left: -24,
      fontFamily: FontFamily.mono,
      fontSize: 112,
      lineHeight: 112,
      fontWeight: '900',
      color: theme.inkGlow,
      opacity: 0.05,
    },
    iconBox: {
      width: 36,
      height: 36,
      borderWidth: borderWidth.hairline,
      borderColor: `${theme.ink}4D`,
      backgroundColor: theme.paperWarm,
      borderRadius: radiusScale.md,
      alignItems: 'center',
      justifyContent: 'center',
    },
    stampText: {
      fontFamily: FontFamily.mono,
      fontSize: 10,
      fontWeight: '700',
      letterSpacing: 1.5,
      color: theme.primary,
    },
    arrowHover: {
      width: 20,
      height: 20,
    },
    qa3daCard: {
      position: 'relative',
      overflow: 'hidden',
      minHeight: 352,
      width: '100%',
      maxWidth: 512,
      borderRadius: radiusScale.lg,
      borderWidth: borderWidth.thick,
      borderColor: theme.ink,
      backgroundColor: theme.paperWarm,
      padding: Spacing.six,
      alignItems: 'center',
      justifyContent: 'space-between',
      ...hardShadow(shadows.qa3da.offset, shadows.qa3da.elevation),
    },
    badgePill: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: Spacing.one + 2,
      borderWidth: borderWidth.hairline,
      borderColor: theme.primary,
      backgroundColor: `${theme.primary}0D`,
      borderRadius: radiusScale.full,
      paddingHorizontal: Spacing.three,
      paddingVertical: 2,
    },
    cardDivider: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: Spacing.two,
      width: 112,
    },
    cardDividerText: {
      fontFamily: FontFamily.mono,
      fontSize: 10,
      color: `${theme.destructive}66`,
    },
  });
}

export function useBrutalistStyles() {
  const { theme } = useAppTheme();
  return createBrutalistStyles(theme);
}
