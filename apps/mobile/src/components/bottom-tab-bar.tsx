import { useEffect, useState } from "react"
import { Platform, Pressable, StyleSheet, View } from "react-native"
import * as Font from "expo-font"
import { SymbolView } from "expo-symbols"

import type { BottomTabBarProps } from "expo-router/js-tabs"
import { useAppTheme } from "@/theme/ThemeContext"
import { Spacing, TAB_BAR_HEIGHT } from "@/theme/spacing"
import type { AndroidSymbolName, IOSSymbolName } from "@/theme/symbols"
import { AppText } from "@/components/ui/text"

const FILLED_FONT = "MaterialSymbols_400Regular_Filled"

type NavItem = {
  name: string
  label: string
  ios: IOSSymbolName
  iosFilled: IOSSymbolName
  android: AndroidSymbolName
  web: AndroidSymbolName
  codepoint: number
}

const NAV_ITEMS: NavItem[] = [
  {
    name: "index",
    label: "الرئيسية",
    ios: "house",
    iosFilled: "house.fill",
    android: "home",
    web: "home",
    codepoint: 59530,
  },
  {
    name: "games",
    label: "الألعاب",
    ios: "gamecontroller",
    iosFilled: "gamecontroller.fill",
    android: "sports_esports",
    web: "sports_esports",
    codepoint: 59944,
  },
  {
    name: "players",
    label: "اللعيبة",
    ios: "person.2",
    iosFilled: "person.2.fill",
    android: "group",
    web: "group",
    codepoint: 59375,
  },
  {
    name: "feedback",
    label: "الملاحظات",
    ios: "message",
    iosFilled: "message.fill",
    android: "chat_bubble",
    web: "chat_bubble",
    codepoint: 57546,
  },
  {
    name: "settings",
    label: "الإعدادات",
    ios: "gearshape",
    iosFilled: "gearshape.fill",
    android: "settings",
    web: "settings",
    codepoint: 59576,
  },
]

export function BottomTabBar({
  state,
  descriptors,
  emitter,
  navigateToTab,
  insets,
}: BottomTabBarProps) {
  const { theme } = useAppTheme()
  const [filledLoaded, setFilledLoaded] = useState(false)

  useEffect(() => {
    Font.loadAsync({
      [FILLED_FONT]: require("@expo-google-fonts/material-symbols/400Regular_Filled/MaterialSymbols_400Regular_Filled.ttf"),
    })
      .then(() => setFilledLoaded(true))
      .catch(() => {
        /* fall back to outlined glyphs */
      })
  }, [])

  const focusedKey = state.routes[state.index]?.key
  const background = `${theme.paper}`
  const border = `${theme.ink}1A`
  const activeColor = theme.primary
  const inactiveColor = theme.inkSoft

  return (
    <View
      style={[
        styles.container,
        {
          minHeight: TAB_BAR_HEIGHT,
          paddingBottom: insets.bottom,
          backgroundColor: background,
          borderColor: border,
          borderWidth: theme.borderWidth.hairline,
          shadowColor: theme.shadows.softColor,
          shadowOffset: { width: 0, height: theme.shadows.card.offset * 2 },
          shadowOpacity: 1,
          shadowRadius: theme.shadows.card.offset * 3,
          elevation: theme.shadows.card.elevation * 2,
        },
      ]}
    >
      <View style={styles.content}>
        {state.routes.map((route) => {
          const item = NAV_ITEMS.find((entry) => entry.name === route.name)
          if (!item) return null

          const isFocused = route.key === focusedKey
          const options = descriptors[route.key]?.options
          const color = isFocused ? activeColor : inactiveColor

          const onPress = () => {
            const event = emitter.emit({
              type: "tabPress",
              target: route.key,
              canPreventDefault: true,
            })
            if (!isFocused && !event.defaultPrevented) navigateToTab(route.key)
          }
          const onLongPress = () =>
            emitter.emit({ type: "tabLongPress", target: route.key })

          return (
            <Pressable
              key={route.key}
              accessibilityRole="tab"
              accessibilityLabel={
                options?.tabBarAccessibilityLabel ?? item.label
              }
              accessibilityState={{ selected: isFocused }}
              onPress={onPress}
              onLongPress={onLongPress}
              style={({ pressed }) => [styles.item, pressed && styles.pressed]}
            >
              {Platform.OS === "ios" ? (
                <SymbolView
                  name={{ ios: isFocused ? item.iosFilled : item.ios }}
                  size={20}
                  tintColor={color}
                />
              ) : isFocused && filledLoaded ? (
                <AppText
                  variant="body"
                  style={[
                    styles.filledGlyph,
                    { color, fontFamily: FILLED_FONT },
                  ]}
                >
                  {String.fromCharCode(item.codepoint)}
                </AppText>
              ) : (
                <SymbolView
                  name={{ android: item.android, web: item.web }}
                  size={20}
                  tintColor={color}
                />
              )}
              <AppText
                variant="caption"
                numberOfLines={1}
                style={[
                  styles.label,
                  { color, fontWeight: isFocused ? "900" : "600" },
                ]}
              >
                {item.label}
              </AppText>
            </Pressable>
          )
        })}
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 50,
  },
  content: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    padding: Spacing.two,
  },
  item: {
    minWidth: 64,
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: Spacing.one,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.two,
  },
  filledGlyph: {
    fontSize: 20,
    lineHeight: 20,
    textAlign: "center",
    includeFontPadding: false,
  },
  pressed: { opacity: 0.7 },
  label: { textAlign: "center" },
})
