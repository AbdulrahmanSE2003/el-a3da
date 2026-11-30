import { useAppTheme } from '@/theme/ThemeContext';

/**
 * Legacy-shaped theme adapter. New code should consume `useAppTheme()` directly;
 * this keeps older template helpers on the unified token set.
 */
export function useTheme() {
  const { theme } = useAppTheme();

  return {
    ...theme,
    text: theme.foreground,
    textSecondary: theme.mutedForeground,
    backgroundElement: theme.elevatedSurface,
    backgroundSelected: theme.muted,
  };
}
