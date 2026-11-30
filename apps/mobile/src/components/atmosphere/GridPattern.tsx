import { memo } from "react"
import { StyleSheet } from "react-native"

import { useAppTheme } from "@/theme/ThemeContext"
import Svg, { Defs, Pattern, Circle, Rect } from "react-native-svg"

function GridPatternComponent() {
  const { theme } = useAppTheme()

  return (
    <Svg style={styles.root} width="100%" height="100%" pointerEvents="none">
      {" "}
      <Defs>
        <Pattern
          id="dotGrid"
          width={18}
          height={18}
          patternUnits="userSpaceOnUse"
        >
          <Circle cx={9} cy={9} r={1.5} fill={theme.ink} />
        </Pattern>
      </Defs>
      <Rect width="100%" height="100%" fill="url(#dotGrid)" opacity={0.03} />
    </Svg>
  )
}

export default memo(GridPatternComponent)

const styles = StyleSheet.create({
  root: {
    ...StyleSheet.absoluteFill,
  },
})
