import { useEffect, useState } from "react"
import {
  Pressable,
  ScrollView,
  StyleSheet,
  useWindowDimensions,
  View,
} from "react-native"
import * as WebBrowser from "expo-web-browser"
import { SymbolView } from "expo-symbols"

import { Screen } from "@/components/ui/screen"
import { Card } from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"
import { Badge } from "@/components/ui/badge"
import { AppText } from "@/components/ui/text"
import { Sheet } from "@/components/ui/sheet"
import { useAppTheme } from "@/theme/ThemeContext"
import { THEMES } from "@/theme/themes"
import { Spacing } from "@/theme/spacing"
import type { PlatformSymbol } from "@/theme/symbols"
import {
  APPEARANCE_PREFERENCES,
  THEME_DESCRIPTIONS,
  THEME_KEYS,
  THEME_LABELS,
  type AppearancePreference,
  type ThemeKey,
} from "@/theme/types"
import {
  isSoundEffectsMuted,
  setSoundEffectsMuted,
  subscribeToSoundEffectsMute,
} from "@/lib/sound-mute"

const APP_VERSION = "1.0.0"

const APPEARANCE_LABELS: Record<AppearancePreference, string> = {
  system: "النظام",
  light: "فاتح",
  dark: "داكن",
}

const APPEARANCE_DESCRIPTIONS: Record<AppearancePreference, string> = {
  system: "يتبع إعدادات المظهر في جهازك تلقائياً",
  light: "يفضل فاتحاً دايماً",
  dark: "يفضل داكناً دايماً",
}

const CHECK_ICON: PlatformSymbol = {
  ios: "checkmark",
  android: "check",
  web: "check",
}
const INFO_ICON: PlatformSymbol = {
  ios: "info.circle",
  android: "info",
  web: "info",
}
const BACK_ICON: PlatformSymbol = {
  ios: "arrow.left",
  android: "arrow_back",
  web: "arrow_back",
}
const COFFEE_ICON: PlatformSymbol = {
  ios: "cup.and.saucer.fill",
  android: "coffee",
  web: "coffee",
}
const CLOSE_ICON: PlatformSymbol = {
  ios: "xmark",
  android: "close",
  web: "close",
}
const CODE_ICON: PlatformSymbol = {
  ios: "chevron.left.slash.chevron.right",
  android: "code",
  web: "code",
}
const BRANCH_ICON: PlatformSymbol = {
  ios: "arrow.triangle.branch",
  android: "account_tree",
  web: "account_tree",
}
const GLOBE_ICON: PlatformSymbol = {
  ios: "globe",
  android: "public",
  web: "public",
}

export default function SettingsScreen() {
  const {
    theme,
    themeKey,
    colorScheme,
    appearancePreference,
    setTheme,
    setAppearancePreference,
  } = useAppTheme()
  const { width } = useWindowDimensions()

  const [sfxMuted, setSfxMuted] = useState(isSoundEffectsMuted())
  useEffect(() => subscribeToSoundEffectsMute((next) => setSfxMuted(next)), [])

  const [aboutOpen, setAboutOpen] = useState(false)
  const openLink = (url: string) => {
    WebBrowser.openBrowserAsync(url).catch(() => {})
  }

  const modalWidth = Math.max(0, Math.min(width - Spacing.eight, 560))
  const dialogShadow = theme.shadows.dialog

  return (
    <Screen
      withTabBar
      style={{ backgroundColor: theme.background }}
      contentContainerStyle={styles.container}
    >
      <View style={styles.header}>
        <AppText variant="label" mono style={{ color: theme.primary }}>
          SETTINGS
        </AppText>
        <AppText variant="h1" style={{ color: theme.foreground }}>
          الإعدادات
        </AppText>
        <AppText variant="small" style={{ color: theme.inkSoft }}>
          ظبّط حسابك وتفضلاتك في القعدة بالشكل اللي يريحك.
        </AppText>
      </View>

      <View style={styles.section}>
        <View style={styles.sectionHead}>
          <AppText variant="h3" style={{ color: theme.foreground }}>
            شكل القعدة
          </AppText>
          <AppText variant="small" style={{ color: theme.inkSoft }}>
            اختار المظهر والألوان اللي ترتاح لها وانت بتلعب.
          </AppText>
        </View>

        <View style={styles.gap3}>
          {THEME_KEYS.map((value: ThemeKey) => {
            const preview = THEMES[value][colorScheme]
            const selected = themeKey === value
            const radius = preview.radiusScale.md
            const shadow = theme.shadows.button
            return (
              <Pressable
                key={value}
                onPress={() => setTheme(value)}
                accessibilityRole="button"
                accessibilityState={{ selected }}
                style={({ pressed }: { pressed: boolean }) => [
                  styles.themeCard,
                  {
                    backgroundColor: theme.surface,
                    borderColor: selected ? theme.primary : theme.border,
                    borderWidth: selected
                      ? theme.borderWidth.thin
                      : theme.borderWidth.hairline,
                    borderRadius: radius,
                    shadowColor: selected ? theme.shadows.color : "transparent",
                    shadowOffset: {
                      width: shadow.offset,
                      height: shadow.offset,
                    },
                    shadowOpacity: selected ? 1 : 0,
                    shadowRadius: 0,
                    elevation: selected ? shadow.elevation : 0,
                    opacity: pressed ? 0.85 : 1,
                  },
                ]}
              >
                <View style={styles.themeCardRow}>
                  <View
                    style={[
                      styles.preview,
                      {
                        backgroundColor: preview.paperWarm,
                        borderColor: preview.ink,
                        borderRadius: radius,
                      },
                    ]}
                  >
                    <View style={styles.previewTop}>
                      <View
                        style={[
                          styles.dot,
                          {
                            backgroundColor: preview.primary,
                            borderRadius:
                              value === "cafe"
                                ? preview.radiusScale.sm
                                : preview.radiusScale.full,
                          },
                        ]}
                      />
                      <View
                        style={[
                          styles.line,
                          {
                            width: 28,
                            backgroundColor: preview.foreground,
                            borderRadius: radius,
                          },
                        ]}
                      />
                    </View>
                    <View style={styles.previewMid}>
                      <View
                        style={[
                          styles.line,
                          {
                            width: "100%",
                            height: 6,
                            backgroundColor: preview.foreground,
                            borderRadius: radius,
                          },
                        ]}
                      />
                      <View
                        style={[
                          styles.line,
                          {
                            width: "66%",
                            height: 4,
                            backgroundColor: preview.mutedForeground,
                            borderRadius: radius,
                          },
                        ]}
                      />
                    </View>
                    <View
                      style={[
                        styles.accentBar,
                        {
                          backgroundColor: preview.primary,
                          borderRadius: radius,
                        },
                      ]}
                    />
                  </View>

                  <View style={styles.themeTextCol}>
                    <View style={styles.themeTitleRow}>
                      <AppText
                        variant="bodyBold"
                        numberOfLines={1}
                        style={{ color: theme.foreground }}
                      >
                        {THEME_LABELS[value]}
                      </AppText>
                      {selected ? (
                        <View
                          style={[
                            styles.checkBadge,
                            {
                              backgroundColor: theme.primary,
                              borderRadius: theme.radiusScale.md,
                            },
                          ]}
                        >
                          <SymbolView
                            name={CHECK_ICON}
                            size={12}
                            tintColor={theme.primaryForeground}
                          />
                        </View>
                      ) : null}
                    </View>
                    <AppText variant="small" style={{ color: theme.inkSoft }}>
                      {THEME_DESCRIPTIONS[value]}
                    </AppText>
                    <View style={styles.swatchRow}>
                      {[
                        preview.paperWarm,
                        preview.foreground,
                        preview.primary,
                      ].map((c, i) => (
                        <View
                          key={i}
                          style={[
                            styles.swatch,
                            {
                              backgroundColor: c,
                              borderRadius: radius,
                              borderColor: theme.border,
                            },
                          ]}
                        />
                      ))}
                    </View>
                  </View>
                </View>
              </Pressable>
            )
          })}
        </View>
      </View>

      <View style={styles.section}>
        <View style={styles.sectionHead}>
          <AppText variant="h3" style={{ color: theme.foreground }}>
            المظهر
          </AppText>
          <AppText variant="small" style={{ color: theme.inkSoft }}>
            اتبع إعدادات الجهاز ولا ثبّت الوضع على كيفك.
          </AppText>
        </View>
        <Card style={styles.card}>
          <View style={styles.appearanceOptions}>
            {APPEARANCE_PREFERENCES.map((value) => {
              const selected = appearancePreference === value
              const shadow = theme.shadows.button
              return (
                <Pressable
                  key={value}
                  onPress={() => setAppearancePreference(value)}
                  accessibilityRole="radio"
                  accessibilityState={{ checked: selected }}
                  style={({ pressed }: { pressed: boolean }) => [
                    styles.appearanceOption,
                    {
                      backgroundColor: selected
                        ? theme.primary
                        : theme.elevatedSurface,
                      borderColor: selected ? theme.primary : theme.border,
                      borderRadius: theme.radiusScale.md,
                      borderWidth: selected
                        ? theme.borderWidth.thin
                        : theme.borderWidth.hairline,
                      shadowColor: selected
                        ? theme.shadows.color
                        : "transparent",
                      shadowOffset: {
                        width: shadow.offset,
                        height: shadow.offset,
                      },
                      shadowOpacity: selected ? 1 : 0,
                      shadowRadius: 0,
                      elevation: selected ? shadow.elevation : 0,
                      opacity: pressed ? 0.85 : 1,
                    },
                  ]}
                >
                  <View style={styles.appearanceText}>
                    <AppText
                      variant="bodyBold"
                      style={{
                        color: selected
                          ? theme.primaryForeground
                          : theme.foreground,
                      }}
                    >
                      {APPEARANCE_LABELS[value]}
                    </AppText>
                    <AppText
                      variant="small"
                      style={{
                        color: selected
                          ? theme.primaryForeground
                          : theme.inkSoft,
                      }}
                    >
                      {APPEARANCE_DESCRIPTIONS[value]}
                    </AppText>
                  </View>
                  {selected ? (
                    <View
                      style={[
                        styles.checkBadge,
                        {
                          backgroundColor: theme.primaryForeground,
                          borderRadius: theme.radiusScale.md,
                        },
                      ]}
                    >
                      <SymbolView
                        name={CHECK_ICON}
                        size={12}
                        tintColor={theme.primary}
                      />
                    </View>
                  ) : null}
                </Pressable>
              )
            })}
          </View>
        </Card>
        <AppText
          variant="smallBold"
          style={[styles.note, { color: theme.inkSoft }]}
        >
          {`الوضع الحالي: ${colorScheme === "dark" ? "داكن" : "فاتح"}${appearancePreference === "system" ? " (من إعدادات الجهاز)" : ""}`}
        </AppText>
        <AppText
          variant="smallBold"
          style={[styles.note, { color: theme.inkSoft }]}
        >
          اختيار المظهر مستقل عن لون القعدة، براحتك ظبط ألوانك على كيفك! ✨
        </AppText>
      </View>

      <View style={styles.section}>
        <Card style={styles.card}>
          <View style={styles.cardRow}>
            <View style={styles.cardText}>
              <AppText variant="bodyBold" style={{ color: theme.foreground }}>
                المؤثرات الصوتية
              </AppText>
            </View>
            <Switch
              value={!sfxMuted}
              onValueChange={(checked) => setSoundEffectsMuted(!checked)}
            />
          </View>
        </Card>
        <AppText
          variant="smallBold"
          style={[styles.note, { color: theme.inkSoft }]}
        >
          أصوات تفاعلية أثناء اللعب، موصى بتفعيلها للاستمتاع بتجربة القعدة
          كاملة.
        </AppText>
      </View>

      <Sheet
        visible={aboutOpen}
        onClose={() => setAboutOpen(false)}
        title="عن القعدة"
      >
        <ScrollView contentContainerStyle={styles.modalBody}>
          <View
            style={[
              styles.bannerCard,
              {
                backgroundColor: theme.paperWarm,
                borderColor: theme.ink,
                borderRadius: theme.radiusScale.md,
              },
            ]}
          >
            <View style={styles.bannerLeft}>
              <View
                style={[
                  styles.bannerIcon,
                  {
                    backgroundColor: theme.paper,
                    borderColor: theme.ink,
                    borderRadius: theme.radiusScale.md,
                  },
                ]}
              >
                <SymbolView
                  name={COFFEE_ICON}
                  size={22}
                  tintColor={theme.primary}
                  fallback={null}
                />
              </View>
              <View>
                <AppText variant="bodyBold" style={{ color: theme.foreground }}>
                  القعدة
                </AppText>
                <AppText variant="small" style={{ color: theme.inkSoft }}>
                  ضحك ولعب وذكريات مع الشلة
                </AppText>
              </View>
            </View>
            <Badge label={`v${APP_VERSION}`} color={theme.inkSoft} mono />
          </View>

          <View style={styles.modalSection}>
            <View style={styles.modalSectionHead}>
              <SymbolView
                name={INFO_ICON}
                size={16}
                tintColor={theme.primary}
              />
              <AppText variant="label" style={{ color: theme.inkSoft }}>
                كيف بدأت الحكاية؟
              </AppText>
            </View>
            <AppText
              variant="small"
              style={[
                styles.storyText,
                {
                  color: theme.inkSoft,
                  borderColor: theme.border,
                  backgroundColor: `${theme.paperWarm}4D`,
                  borderRadius: theme.radiusScale.md,
                },
              ]}
            >
              القعدة هي اللعبة اللي بتجمع الشلة في أي وقت، سواء قاعدين على
              القهوة، مسافرين، أو النت فاصل. تطبيق مصري بالكامل مخصص للألعاب،
              الأسئلة، والضحك، وشغال أوفلاين من غير نت عشان القعدة تفضل شغالة
            </AppText>
          </View>

          <View style={styles.modalSection}>
            <View style={styles.modalSectionHead}>
              <SymbolView
                name={CODE_ICON}
                size={16}
                tintColor={theme.primary}
              />
              <AppText variant="label" style={{ color: theme.inkSoft }}>
                التطوير
              </AppText>
            </View>
            <View
              style={[
                styles.devCard,
                {
                  backgroundColor: theme.surface,
                  borderColor: theme.ink,
                  borderRadius: theme.radiusScale.md,
                  shadowColor: theme.shadows.color,
                },
              ]}
            >
              <AppText variant="bodyBold" style={{ color: theme.foreground }}>
                Abdulrahman Saad Hassan
              </AppText>
              <AppText variant="small" style={{ color: theme.inkSoft }}>
                Frontend Engineer · Project Developer
              </AppText>
              <View style={styles.linkRow}>
                <Pressable
                  onPress={() =>
                    openLink("https://github.com/AbdulrahmanSE2003")
                  }
                  style={[
                    styles.linkBtn,
                    {
                      backgroundColor: theme.paper,
                      borderColor: theme.ink,
                      borderRadius: theme.radiusScale.md,
                    },
                  ]}
                >
                  <SymbolView
                    name={BRANCH_ICON}
                    size={14}
                    tintColor={theme.foreground}
                  />
                  <AppText
                    variant="smallBold"
                    style={{ color: theme.foreground }}
                  >
                    GitHub
                  </AppText>
                </Pressable>
                <Pressable
                  onPress={() => openLink("https://mnmlst-dev.vercel.app")}
                  style={[
                    styles.linkBtn,
                    {
                      backgroundColor: theme.paper,
                      borderColor: theme.ink,
                      borderRadius: theme.radiusScale.md,
                    },
                  ]}
                >
                  <SymbolView
                    name={GLOBE_ICON}
                    size={14}
                    tintColor={theme.primary}
                  />
                  <AppText
                    variant="smallBold"
                    style={{ color: theme.foreground }}
                  >
                    الموقع الشخصي
                  </AppText>
                </Pressable>
              </View>
            </View>
          </View>

          <View style={[styles.modalFooter, { borderTopColor: theme.border }]}>
            <AppText variant="small" style={{ color: theme.inkSoft }}>
              اجمعوا الشلة، والباقي على القعدة.
            </AppText>
          </View>
        </ScrollView>
      </Sheet>
    </Screen>
  )
}

const styles = StyleSheet.create({
  container: { gap: Spacing.six },
  header: { gap: Spacing.one },
  section: { gap: Spacing.three },
  sectionHead: { gap: Spacing.half },
  gap3: { gap: Spacing.three },

  themeCard: { padding: Spacing.three },
  themeCardRow: {
    flexDirection: "row",
    gap: Spacing.three,
    alignItems: "flex-start",
  },
  preview: {
    width: 96,
    height: 80,
    borderWidth: 1,
    padding: Spacing.two,
    justifyContent: "space-between",
  },
  previewTop: { flexDirection: "row", alignItems: "center", gap: Spacing.half },
  dot: { width: 8, height: 8 },
  line: { height: 4 },
  previewMid: { gap: Spacing.one },
  accentBar: { height: 8, width: 32 },
  themeTextCol: { flex: 1, gap: Spacing.one },
  themeTitleRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: Spacing.two,
  },
  checkBadge: {
    width: 24,
    height: 24,
    alignItems: "center",
    justifyContent: "center",
  },
  swatchRow: {
    flexDirection: "row",
    gap: Spacing.one + 2,
    paddingTop: Spacing.one,
  },
  swatch: { width: 14, height: 14, borderWidth: 1 },

  card: { padding: Spacing.four },
  cardRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: Spacing.three,
    width: "100%",
  },
  cardText: { flex: 1, gap: Spacing.half },
  appearanceOptions: { gap: Spacing.two },
  appearanceOption: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: Spacing.three,
    paddingVertical: Spacing.three,
    paddingHorizontal: Spacing.three,
  },
  appearanceText: { flex: 1, gap: Spacing.half },
  note: { lineHeight: 22 },

  aboutTrigger: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: Spacing.three,
    padding: Spacing.four,
  },
  iconBadge: {
    width: 36,
    height: 36,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  aboutTextCol: { flex: 1, gap: Spacing.one },
  aboutTitleRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: Spacing.two,
  },
  aboutLinkRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.half,
    marginTop: Spacing.one,
  },

  modalOverlay: { flex: 1, justifyContent: "flex-end", alignItems: "center" },
  modalCard: { maxHeight: "85%", overflow: "hidden" },
  modalHeader: {
    padding: Spacing.five,
    borderBottomWidth: 2,
    gap: Spacing.half,
    position: "relative",
  },
  modalTitleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.two,
  },
  closeBtn: {
    position: "absolute",
    top: Spacing.four,
    insetInlineStart: Spacing.four,
    width: 32,
    height: 32,
    alignItems: "center",
    justifyContent: "center",
  },
  modalBody: { padding: Spacing.four, gap: Spacing.four },
  bannerCard: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: Spacing.three,
    padding: Spacing.three,
    borderWidth: 2,
  },
  bannerLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.three,
    flex: 1,
  },
  bannerIcon: {
    width: 44,
    height: 44,
    borderWidth: 2,
    alignItems: "center",
    justifyContent: "center",
  },
  modalSection: { gap: Spacing.two },
  modalSectionHead: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.two,
  },
  storyText: { lineHeight: 22, padding: Spacing.three, borderWidth: 1 },
  devCard: { padding: Spacing.three, borderWidth: 2, gap: Spacing.half },
  linkRow: { flexDirection: "row", gap: Spacing.two, marginTop: Spacing.two },
  linkBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.one + 2,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.two,
    borderWidth: 2,
  },
  modalFooter: {
    alignItems: "center",
    paddingTop: Spacing.three,
    borderTopWidth: 1,
  },
})
