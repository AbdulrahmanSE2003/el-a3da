import { StyleSheet, View } from "react-native"

import { useAppTheme } from "@/theme/ThemeContext"
import { Spacing } from "@/theme/spacing"
import { AppText } from "@/components/ui/text"

type PlaceholderScreenProps = {
  title: string
  detail?: string
}

export function PlaceholderScreen({ title, detail }: PlaceholderScreenProps) {
  const { theme } = useAppTheme()
  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <AppText variant="h2" style={{ color: theme.foreground }}>
        {title}
      </AppText>
      {detail ? (
        <AppText variant="small" mono style={{ color: theme.mutedForeground }}>
          {detail}
        </AppText>
      ) : null}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: Spacing.two,
    padding: Spacing.six,
  },
})
