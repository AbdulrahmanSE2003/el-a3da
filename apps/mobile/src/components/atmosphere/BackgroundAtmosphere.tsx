import { memo } from "react"
import { StyleSheet, View } from "react-native"
import Svg, { Rect, Text, Circle, Line, Path } from "react-native-svg"

import { useAppTheme } from "@/theme/ThemeContext"
import { FontFamily } from "@/theme/typography"

type CardColors = { ink: string; paperWarm: string; copper: string }
type PipColors = { ink: string; paperWarm: string }

/** Card SVG matching web: width=140 height=200 viewBox="0 0 100 140" */
function PlayingCard({ ink, paperWarm, copper }: CardColors) {
  return (
    <Svg
      width={140}
      height={200}
      viewBox="0 0 100 140"
      fill="none"
      stroke={ink}
      strokeWidth={2}
      pointerEvents="none"
    >
      <Rect x={5} y={5} width={90} height={130} rx={8} fill={paperWarm} />
      <Text x={25} y={30} fontSize={20} fontWeight={800} fill={ink}>
        A
      </Text>
      <Path d="M50 50 L65 75 L50 100 L35 75 Z" fill={copper} />
    </Svg>
  )
}

function Domino({ ink, paperWarm }: PipColors) {
  return (
    <Svg
      width={120}
      height={240}
      viewBox="0 0 80 150"
      fill="none"
      stroke={ink}
      strokeWidth={2}
      pointerEvents="none"
    >
      <Rect x={5} y={5} width={70} height={140} rx={6} fill={paperWarm} />
      <Line x1={10} y1={75} x2={70} y2={75} stroke={ink} strokeWidth={2} />
      <Circle cx={40} cy={40} r={5} fill={ink} />
      <Circle cx={25} cy={100} r={5} fill={ink} />
      <Circle cx={55} cy={120} r={5} fill={ink} />
    </Svg>
  )
}

function Die({ ink, paperWarm }: PipColors) {
  return (
    <Svg
      width={80}
      height={80}
      viewBox="0 0 60 60"
      fill="none"
      stroke={ink}
      strokeWidth={2}
      pointerEvents="none"
    >
      <Rect x={5} y={5} width={50} height={50} rx={8} fill={paperWarm} />
      <Circle cx={18} cy={18} r={4} fill={ink} />
      <Circle cx={42} cy={42} r={4} fill={ink} />
      <Circle cx={30} cy={30} r={4} fill={ink} />
    </Svg>
  )
}

/**
 * Background atmosphere — 4 SVG pieces with distinct absolute positions,
 * matching the web Framer Motion source. Each piece is wrapped in a View
 * with absolute positioning (Yoga layout), then the SVG renders inside.
 */
function BackgroundAtmosphereComponent() {
  const { theme } = useAppTheme()
  const ink = theme.ink
  const paperWarm = theme.paperWarm
  const copper = theme.copper

  return (
    <View
      style={styles.root}
      pointerEvents="none"
      importantForAccessibility="no-hide-descendants"
    >
      {/* 1. Card - top right --- */}
      <View
        style={[
          styles.piece,
          styles.cardTop,
          { transform: [{ rotate: "-12deg" }] },
        ]}
      >
        <PlayingCard ink={ink} paperWarm={paperWarm} copper={copper} />
      </View>

      {/* 2. Domino - bottom left --- */}
      <View
        style={[
          styles.piece,
          styles.dominoBottom,
          { transform: [{ rotate: "25deg" }] },
        ]}
      >
        <Domino ink={ink} paperWarm={paperWarm} />
      </View>

      {/* 3. Card - bottom left --- */}
      <View
        style={[
          styles.piece,
          styles.cardBottom,
          { transform: [{ rotate: "-12deg" }] },
        ]}
      >
        <PlayingCard ink={ink} paperWarm={paperWarm} copper={copper} />
      </View>

      {/* 4. Die - top left --- */}
      <View
        style={[
          styles.piece,
          styles.dieTop,
          { transform: [{ rotate: "35deg" }] },
        ]}
      >
        <Die ink={ink} paperWarm={paperWarm} />
      </View>
    </View>
  )
}

export default memo(BackgroundAtmosphereComponent)

const styles = StyleSheet.create({
  root: {
    ...StyleSheet.absoluteFill,
    overflow: "hidden",
  },
  piece: {
    position: "absolute",
    opacity: 0.2,
  },
  cardTop: { top: -32, left: -48 },
  dominoBottom: { left: -48, bottom: 32 },
  cardBottom: { bottom: 32, right: -48 },
  dieTop: { top: 80, right: 16 },

  card: {
    width: 126,
    height: 182,
    borderRadius: 11,
    borderWidth: 3,
    padding: 16,
    alignItems: "center",
    justifyContent: "space-between",
  },
  cardLetter: {
    alignSelf: "flex-start",
    fontFamily: FontFamily.sansBlack,
    fontSize: 20,
    lineHeight: 24,
    includeFontPadding: false,
  },
  diamondWrap: { flex: 1, alignItems: "center", justifyContent: "center" },
  diamond: { width: 32, height: 32, borderRadius: 2 },

  domino: {
    width: 105,
    height: 210,
    borderRadius: 9,
    borderWidth: 3,
  },
  dominoDivider: {
    position: "absolute",
    top: "50%",
    left: 10,
    right: 10,
    height: 2,
  },
  pip: {
    position: "absolute",
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  dominoPipTop: { top: "22%", left: "50%", transform: [{ translateX: -6 }] },
  dominoPipMiddle: { top: "58%", left: "20%", transform: [{ translateX: -6 }] },
  dominoPipBottom: { top: "72%", left: "70%", transform: [{ translateX: -6 }] },

  die: {
    width: 72,
    height: 72,
    borderRadius: 12,
    borderWidth: 3,
  },
  diePip: { position: "absolute", width: 8, height: 8, borderRadius: 4 },
  diePipTopLeft: { top: 16, left: 16 },
  diePipCenter: { top: 32, left: 32 },
  diePipBottomRight: { top: 48, left: 48 },
})
