import { ScrollView, StyleSheet, View, useWindowDimensions, type StyleProp, type ViewStyle } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import BackgroundAtmosphere from '@/components/atmosphere/BackgroundAtmosphere';
import GridPattern from '@/components/atmosphere/GridPattern';
import { useAppTheme } from '@/theme/ThemeContext';
import { MAX_CONTENT_WIDTH, Spacing, TAB_BAR_HEIGHT } from '@/theme/spacing';

type ScreenProps = {
  children: React.ReactNode;
  scroll?: boolean;
  withTabBar?: boolean;
  contentContainerStyle?: StyleProp<ViewStyle>;
  style?: StyleProp<ViewStyle>;
};

/**
 * The only page-level layout wrapper. It computes an explicit pixel width
 * instead of relying on `maxWidth` inside a ScrollView, so small screens get
 * 100% width and wide screens get a centered 760px column. The bottom tab bar
 * is rendered outside this wrapper by the tab layout, so it stays full width.
 *
 * The two atmosphere layers are mounted once here behind every main screen.
 * They are static and memoized, so scrolling and theme changes do not create
 * animation work or large view trees.
 */
export function Screen({ children, scroll = true, withTabBar = false, contentContainerStyle, style }: ScreenProps) {
  const { theme } = useAppTheme();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();

  const availableWidth = Math.max(0, width - insets.left - insets.right);
  const contentWidth = Math.min(availableWidth, MAX_CONTENT_WIDTH);
  const bottomPadding = insets.bottom + (withTabBar ? TAB_BAR_HEIGHT + Spacing.four : Spacing.six);

  const rootStyle: StyleProp<ViewStyle> = [
    styles.root,
    {
      backgroundColor: theme.background,
      paddingTop: insets.top,
      paddingLeft: insets.left,
      paddingRight: insets.right,
    },
    style,
  ];

  // Caller styles may add gap/background, but the width contract always wins.
  const innerStyle: StyleProp<ViewStyle> = [
    styles.inner,
    !scroll && styles.nonScrollInner,
    contentContainerStyle,
    {
      width: contentWidth,
      maxWidth: MAX_CONTENT_WIDTH,
      alignSelf: 'center',
    },
  ];

  const atmosphere = (
    <>
      <GridPattern />
      <BackgroundAtmosphere />
    </>
  );

  if (!scroll) {
    return (
      <View style={rootStyle}>
        {atmosphere}
        <View style={[styles.contentLayer, innerStyle, { paddingBottom: bottomPadding }]}>{children}</View>
      </View>
    );
  }

  // Reserve tab-bar clearance on the scroll content itself so the last item
  // can always scroll above the overlay, regardless of the inner column height.
  const scrollContentStyle: StyleProp<ViewStyle> = [
    styles.scrollContent,
    { paddingBottom: bottomPadding },
  ];

  return (
    <View style={rootStyle}>
      {atmosphere}
      <ScrollView
        style={styles.contentLayer}
        contentContainerStyle={scrollContentStyle}
        showsVerticalScrollIndicator={false}
      >
        <View style={innerStyle}>{children}</View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    position: 'relative',
    overflow: 'hidden',
  },
  contentLayer: {
    flex: 1,
    zIndex: 1,
  },
  scrollContent: { flexGrow: 1 },
  inner: {
    paddingTop: Spacing.five,
    paddingHorizontal: Spacing.five,
    gap: Spacing.four,
  },
  nonScrollInner: { flex: 1 },
});
