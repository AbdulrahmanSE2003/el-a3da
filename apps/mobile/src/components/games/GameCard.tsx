import { useRouter } from "expo-router"
import { Pressable, StyleSheet, View } from "react-native"
import { SymbolView } from "expo-symbols"

import { AppText } from "@/components/ui/text"
import {
  isGameAvailable,
  type GameIconName,
  type GameItem,
} from "@/features/games/data/games"
import { GAME_THEMES } from "@/features/games/lib/gameTheme"
import { useAppTheme } from "@/theme/ThemeContext"
import { Spacing } from "@/theme/spacing"
import type { PlatformSymbol } from "@/theme/symbols"

export const GAME_ICONS: Record<GameIconName, PlatformSymbol> = {
  dices: { ios: "dice", android: "casino", web: "casino" },
  // SF Symbols has no bomb/ghost glyph; use the closest valid platform symbols.
  bomb: { ios: "burst.fill", android: "bomb", web: "bomb" },
  ghost: { ios: "person.fill.questionmark", android: "person", web: "person" },
  glasses: { ios: "eyeglasses", android: "eyeglasses", web: "eyeglasses" },
}

const RECOMMENDED_ICON: PlatformSymbol = {
  ios: "sparkles",
  android: "auto_awesome",
  web: "auto_awesome",
}
const OPEN_ICON: PlatformSymbol = {
  ios: "arrow.up.left",
  android: "north_west",
  web: "north_west",
}
const LOCKED_ICON: PlatformSymbol = {
  ios: "lock",
  android: "lock",
  web: "lock",
}

export function GameCard({ game }: { game: GameItem }) {
  const { theme } = useAppTheme()
  const router = useRouter()
  const palette = GAME_THEMES[game.theme]
  const icon = GAME_ICONS[game.icon]
  const available = isGameAvailable(game)
  const radius = theme.radiusScale.md
  const gameShadow = theme.shadows.game
  const gameHoverShadow = theme.shadows.gameHover
  const pressedShadow = theme.shadows.pressed

  const renderCard = (pressed: boolean) => (
    <View
      style={[
        styles.card,
        {
          backgroundColor: palette.card,
          borderColor: palette.border,
          borderRadius: radius,
          borderWidth: theme.borderWidth.thin,
          shadowColor: palette.shadow,
          shadowOffset: {
            width: pressed ? gameHoverShadow.offset : gameShadow.offset,
            height: pressed ? gameHoverShadow.offset : gameShadow.offset,
          },
          shadowOpacity: 1,
          shadowRadius: 0,
          elevation: pressed ? gameHoverShadow.elevation : gameShadow.elevation,
          transform: pressed
            ? [
                { translateX: pressedShadow.offset },
                { translateY: pressedShadow.offset },
              ]
            : undefined,
          opacity: available ? 1 : 0.8,
        },
      ]}
    >
      {game.isRecommended ? (
        <View
          style={[
            styles.ribbon,
            { backgroundColor: theme.primary, borderBottomRightRadius: radius },
          ]}
        >
          <SymbolView
            name={RECOMMENDED_ICON}
            size={12}
            tintColor={theme.primaryForeground}
          />
          <AppText
            variant="caption"
            style={[styles.ribbonText, { color: theme.primaryForeground }]}
          >
            ترشيح القعدة
          </AppText>
        </View>
      ) : null}
      {game.isNew ? (
        <View
          style={[
            styles.ribbon,
            { backgroundColor: theme.paper, borderBottomRightRadius: radius },
          ]}
        >
          <SymbolView name={RECOMMENDED_ICON} size={12} tintColor={theme.ink} />
          <AppText
            variant="caption"
            style={[styles.ribbonText, { color: theme.ink }]}
          >
            لعبة جديدة
          </AppText>
        </View>
      ) : null}

      <View pointerEvents="none" style={styles.iconWatermark}>
        <SymbolView name={icon} size={160} tintColor={palette.iconWatermark} />
      </View>

      <View style={styles.header}>
        {!available ? (
          <View
            style={[
              styles.statusPill,
              {
                backgroundColor: palette.badgeBackground,
                borderColor: palette.badgeBorder,
                borderRadius: theme.radiusScale.full,
              },
            ]}
          >
            <AppText
              variant="caption"
              style={[styles.statusText, { color: palette.badgeForeground }]}
            >
              {game.status}
            </AppText>
          </View>
        ) : (
          <View />
        )}
        <View
          style={[
            styles.iconBox,
            {
              backgroundColor: palette.iconBoxBackground,
              borderColor: palette.iconBoxBorder,
              borderRadius: radius,
              borderWidth: theme.borderWidth.thin,
              shadowColor: theme.shadows.softColor,
              shadowOffset: {
                width: theme.shadows.badge.offset,
                height: theme.shadows.badge.offset,
              },
              shadowOpacity: 1,
              shadowRadius: 0,
              elevation: theme.shadows.badge.elevation,
            },
          ]}
        >
          <SymbolView
            name={icon}
            size={24}
            tintColor={palette.iconForeground}
          />
        </View>
      </View>

      <View style={styles.body}>
        <AppText
          variant="h2"
          style={{ color: pressed ? palette.titleHover : palette.title }}
        >
          {game.title}
        </AppText>
        <AppText
          variant="small"
          style={[styles.description, { color: palette.description }]}
        >
          {game.description}
        </AppText>

        <View style={styles.actionRow}>
          <View
            style={[
              styles.actionBox,
              {
                backgroundColor: available
                  ? palette.actionBackground
                  : palette.disabledBackground,
                borderColor: available
                  ? palette.actionBorder
                  : palette.disabledBorder,
                borderRadius: radius,
                borderWidth: theme.borderWidth.hairline,
              },
            ]}
          >
            <SymbolView
              name={available ? OPEN_ICON : LOCKED_ICON}
              size={available ? 16 : 14}
              tintColor={
                available
                  ? palette.actionForeground
                  : palette.disabledForeground
              }
            />
          </View>
        </View>
      </View>
    </View>
  )

  const withRing = (content: React.ReactNode) =>
    game.isRecommended ? (
      <View
        style={[
          styles.ring,
          {
            borderColor: `${theme.primary}CC`,
            borderWidth: theme.borderWidth.thin,
            borderRadius: radius + 2,
          },
        ]}
      >
        {content}
      </View>
    ) : (
      content
    )

  if (available && game.href) {
    return (
      <Pressable
        onPress={() =>
          router.push({
            pathname: "/games/[gameId]",
            params: { gameId: game.id },
          })
        }
        accessibilityRole="button"
        accessibilityLabel={game.title}
      >
        {({ pressed }) => withRing(renderCard(pressed))}
      </Pressable>
    )
  }

  return withRing(renderCard(false))

  return withRing(renderCard(false))
}

const styles = StyleSheet.create({
  ring: { padding: 2 },
  card: {
    overflow: "hidden",
    minHeight: 192,
    padding: Spacing.five,
    justifyContent: "space-between",
  },
  ribbon: {
    position: "absolute",
    top: 0,
    left: 0,
    zIndex: 2,
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.one,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.one,
  },
  ribbonText: { fontWeight: "900", fontSize: 10 },
  iconWatermark: { position: "absolute", top: -20, left: -20, opacity: 0.25 },
  header: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    minHeight: 24,
  },
  statusPill: { borderWidth: 1, paddingHorizontal: 10, paddingVertical: 2 },
  statusText: { fontSize: 10, fontWeight: "700" },
  iconBox: {
    width: 44,
    height: 44,
    alignItems: "center",
    justifyContent: "center",
    padding: Spacing.two,
  },
  body: { marginTop: Spacing.eight },
  description: { marginTop: Spacing.two, lineHeight: 19 },
  actionRow: {
    flexDirection: "row",
    justifyContent: "flex-end",
    marginTop: Spacing.six,
  },
  actionBox: {
    width: 36,
    height: 36,
    alignItems: "center",
    justifyContent: "center",
  },
})
