import { useRouter, type Href } from "expo-router"
import { Pressable, StyleSheet, View } from "react-native"
import { SymbolView } from "expo-symbols"

import { useAppTheme } from "@/theme/ThemeContext"
import { useBrutalistStyles } from "@/theme/brutalist"
import { Spacing } from "@/theme/spacing"
import type { PlatformSymbol } from "@/theme/symbols"
import { AppText } from "@/components/ui/text"

export interface ActivityCardItem {
  number: string
  stamp: string
  title: string
  description: string
  href: string
  icon: PlatformSymbol
  full?: boolean
}

export interface ActivityCardProps {
  item: ActivityCardItem
}

export function ActivityCard({ item }: ActivityCardProps) {
  const { theme } = useAppTheme()
  const brutal = useBrutalistStyles()
  const router = useRouter()

  return (
    <Pressable
      onPress={() => router.push(item.href as Href)}
      accessibilityRole="button"
      accessibilityLabel={item.title}
      style={({ pressed }) => [
        item.full ? styles.cardFull : styles.cardHalf,
        brutal.cardBrutal,
        { backgroundColor: theme.paper, borderColor: theme.ink },
        pressed && brutal.cardBrutalPressed,
      ]}
    >
      <AppText
        variant="mono"
        style={[brutal.watermarkNum, { color: theme.inkGlow }]}
      >
        {item.number}
      </AppText>
      <View style={styles.cardTop}>
        <View style={brutal.iconBox}>
          <SymbolView name={item.icon} size={16} tintColor={theme.ink} />
        </View>
        <AppText
          variant="label"
          mono
          style={[brutal.stampText, { color: theme.primary }]}
        >
          {item.number}
        </AppText>
      </View>
      <View style={styles.cardBody}>
        <AppText
          variant="label"
          mono
          style={[
            brutal.stampText,
            { color: theme.primary, textAlign: "right" },
          ]}
        >
          {item.stamp}
        </AppText>
        <AppText variant="h3" style={{ color: theme.foreground }}>
          {item.title}
        </AppText>
        <View style={styles.cardBottom}>
          <AppText
            variant="small"
            style={[styles.cardDesc, { color: theme.inkSoft }]}
          >
            {item.description}
          </AppText>
          <SymbolView
            name={{
              ios: "arrow.up.left",
              android: "north_west",
              web: "north_west",
            }}
            size={16}
            tintColor={theme.inkSoft}
            style={brutal.arrowHover}
          />
        </View>
      </View>
    </Pressable>
  )
}

const styles = StyleSheet.create({
  cardFull: { width: "100%" },
  cardHalf: { flex: 1, minWidth: 0, alignSelf: "stretch" },
  cardTop: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  cardBody: { gap: Spacing.one },
  cardDesc: { flex: 1 },
  cardBottom: {
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "space-between",
    gap: Spacing.two,
    marginTop: Spacing.one,
  },
})
