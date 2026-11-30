import {
  DarkTheme,
  Stack,
  ThemeProvider as ExpoThemeProvider,
  type Theme,
} from "expo-router"
import * as Font from "expo-font"
import * as SplashScreen from "expo-splash-screen"
import { I18nManager, Platform, View } from "react-native"
import { SafeAreaProvider } from "react-native-safe-area-context"
import { useLayoutEffect } from "react"

import { AnimatedSplashOverlay } from "@/components/animated-icon"
import {
  ThemeProvider as AppThemeProvider,
  useAppTheme,
} from "@/theme/ThemeContext"

// Establish RTL at the native level where supported. On web this is a no-op;
// the root View below applies `direction: 'rtl'` via Yoga/CSS on every platform.
if (Platform.OS !== "web") {
  try {
    I18nManager.allowRTL(true)
    I18nManager.forceRTL(true)
  } catch {
    /* ignore */
  }
}

import {
  Cairo_400Regular,
  Cairo_700Bold,
  Cairo_900Black,
} from "@expo-google-fonts/cairo"
import {
  IBMPlexMono_400Regular,
  IBMPlexMono_500Medium,
} from "@expo-google-fonts/ibm-plex-mono"

SplashScreen.preventAutoHideAsync()

const FONT_MAP = {
  Cairo_400Regular,
  Cairo_700Bold,
  Cairo_900Black,
  IBMPlexMono_400Regular,
  IBMPlexMono_500Medium,
}

function RootShell() {
  const { theme } = useAppTheme()

  return (
    <View
      style={{
        flex: 1,
        direction: "rtl",
        backgroundColor: theme.background,
      }}
    >
      <AnimatedSplashOverlay />
      <ThemedStack />
    </View>
  )
}

function ThemedStack() {
  const { theme } = useAppTheme()
  const navTheme: Theme = {
    ...DarkTheme,
    colors: {
      ...DarkTheme.colors,
      primary: theme.primary,
      background: theme.background,
      card: theme.surface,
      text: theme.foreground,
      border: theme.border,
      notification: theme.primary,
    },
  }

  return (
    <ExpoThemeProvider value={navTheme}>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="topics/index" options={{ title: "Topics" }} />
        <Stack.Screen
          name="challenges/index"
          options={{ title: "Challenges" }}
        />
        <Stack.Screen name="platform/index" options={{ title: "Platform" }} />
        <Stack.Screen name="games/[gameId]/index" options={{ title: "Game" }} />
      </Stack>
    </ExpoThemeProvider>
  )
}

export default function RootLayout() {
  const [fontsLoaded, fontError] = Font.useFonts(FONT_MAP)

  useLayoutEffect(() => {
    if (fontError) {
      // Proceed even if fonts fail to load; system fonts will be used.
      console.warn("Font loading failed:", fontError)
    }
    if (Platform.OS === "web" && typeof document !== "undefined") {
      document.documentElement.dir = "rtl"
      document.documentElement.lang = "ar"
    }
  }, [fontError])

  if (!fontsLoaded && !fontError) {
    return null
  }

  return (
    <SafeAreaProvider>
      <AppThemeProvider>
        <RootShell />
      </AppThemeProvider>
    </SafeAreaProvider>
  )
}
