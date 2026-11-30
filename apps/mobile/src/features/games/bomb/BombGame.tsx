import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { SymbolView } from 'expo-symbols';

import { Button } from '@/components/ui/button';
import { AppText } from '@/components/ui/text';
import type { GamePalette } from '@/features/games/lib/gameTheme';
import { useAppTheme } from '@/theme/ThemeContext';
import { Spacing } from '@/theme/spacing';
import type { PlatformSymbol } from '@/theme/symbols';

import { bombCategories, maxSeconds, minSeconds } from './constants';
import { setCategory } from './game';
import { bombQuestions } from './questions';
import type { BombCategoryKey, BombGameState } from './types';

const BOMB_ICON: PlatformSymbol = { ios: 'burst.fill', android: 'bomb', web: 'bomb' };
const TIMER_ICON: PlatformSymbol = { ios: 'timer', android: 'timer', web: 'timer' };

const CATEGORY_ENTRIES = Object.entries(bombCategories) as Array<
  [BombCategoryKey, (typeof bombCategories)[BombCategoryKey]]
>;

/** Mobile-native Bomb gameplay using the same pure engine and question set as web. */
export function BombGame({ palette }: { palette: GamePalette }) {
  const { theme } = useAppTheme();
  const [gameState, setGameState] = useState<BombGameState | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<BombCategoryKey>('RANDOM');

  useEffect(() => {
    if (gameState?.phase !== 'playing') return;

    const intervalId = setInterval(() => {
      setGameState((current) => {
        if (!current || current.phase !== 'playing') return current;
        if (current.timer <= 1) {
          return { ...current, timer: 0, phase: 'explosion' };
        }
        return { ...current, timer: current.timer - 1 };
      });
    }, 1000);

    return () => clearInterval(intervalId);
  }, [gameState?.phase]);

  const handleStart = (category: BombCategoryKey) => {
    setSelectedCategory(category);
    const nextState = setCategory(category, bombQuestions);
    if (nextState) setGameState(nextState);
  };

  const handleRestart = () => {
    setSelectedCategory('RANDOM');
    setGameState(null);
  };

  const gameShadow = theme.shadows.game;
  const panelStyle = {
    backgroundColor: palette.card,
    borderColor: palette.border,
    borderRadius: theme.radiusScale.md,
    borderWidth: theme.borderWidth.thin,
    shadowColor: palette.shadow,
    shadowOffset: { width: gameShadow.offset, height: gameShadow.offset },
    shadowOpacity: 1,
    shadowRadius: 0,
    elevation: gameShadow.elevation,
  };

  if (!gameState || gameState.phase === 'setup') {
    return (
      <View style={[styles.panel, panelStyle]}>
        <View style={styles.sectionHead}>
          <SymbolView name={BOMB_ICON} size={22} tintColor={palette.iconForeground} />
          <AppText variant="h3" style={{ color: palette.title }}>قنبلة السؤال</AppText>
        </View>
        <AppText variant="small" style={{ color: palette.description }}>
          {`اختار فئة وابدأ الدور. الوقت هيكون بين ${minSeconds} و${maxSeconds} ثانية.`}
        </AppText>
        <View style={styles.categoryGrid}>
          {CATEGORY_ENTRIES.map(([key, category]) => {
            const selected = selectedCategory === key;
            return (
              <Pressable
                key={key}
                onPress={() => handleStart(key)}
                accessibilityRole="radio"
                accessibilityState={{ checked: selected }}
                style={({ pressed }) => [
                  styles.categoryButton,
                  {
                    backgroundColor: selected ? palette.actionBackground : palette.iconBoxBackground,
                    borderColor: selected ? palette.actionBorder : palette.iconBoxBorder,
                    borderRadius: theme.radiusScale.sm,
                    borderWidth: theme.borderWidth.hairline,
                    opacity: pressed ? 0.85 : 1,
                  },
                ]}
              >
                <SymbolView
                  name={category.symbol}
                  size={18}
                  tintColor={selected ? palette.actionForeground : palette.iconForeground}
                />
                <AppText
                  variant="smallBold"
                  style={{ color: selected ? palette.actionForeground : palette.title }}
                >
                  {category.name}
                </AppText>
              </Pressable>
            );
          })}
        </View>
      </View>
    );
  }

  if (gameState.phase === 'explosion') {
    return (
      <View style={[styles.panel, styles.explosionPanel, panelStyle]}>
        <SymbolView name={BOMB_ICON} size={52} tintColor={palette.actionBackground} />
        <AppText variant="h1" style={{ color: palette.title }}>فرقعت!</AppText>
        <AppText variant="body" style={{ color: palette.description }}>
          الوقت خلص. سلم الموبايل للي بعدك أو ابدأ جولة جديدة.
        </AppText>
        <View
          style={[
            styles.lastQuestion,
            {
              backgroundColor: palette.iconBoxBackground,
              borderColor: palette.iconBoxBorder,
              borderRadius: theme.radiusScale.sm,
              borderWidth: theme.borderWidth.hairline,
            },
          ]}
        >
          <AppText variant="caption" mono style={{ color: palette.description }}>
            {`ID ${gameState.question.id}`}
          </AppText>
          <AppText variant="bodyBold" style={{ color: palette.title }}>
            {gameState.question.text}
          </AppText>
        </View>
        <Button title="جولة جديدة" onPress={handleRestart} />
      </View>
    );
  }

  const category = bombCategories[gameState.category];
  const urgent = gameState.timer <= 10;

  return (
    <View style={[styles.panel, panelStyle]}>
      <View style={styles.timerRow}>
        <SymbolView
          name={TIMER_ICON}
          size={18}
          tintColor={urgent ? palette.titleHover : palette.iconForeground}
        />
        <AppText
          variant="display"
          mono
          style={[styles.timerValue, { color: urgent ? palette.titleHover : palette.title }]}
        >
          {gameState.timer}
        </AppText>
        <AppText variant="smallBold" style={{ color: palette.description }}>ثانية</AppText>
      </View>

      <View
        style={[
          styles.questionBox,
          {
            backgroundColor: palette.iconBoxBackground,
            borderColor: palette.iconBoxBorder,
            borderRadius: theme.radiusScale.sm,
            borderWidth: theme.borderWidth.thin,
          },
        ]}
      >
        <AppText variant="caption" mono style={{ color: palette.description }}>
          {`ID ${gameState.question.id}`}
        </AppText>
        <AppText variant="label" style={{ color: palette.iconForeground }}>
          {category.name}
        </AppText>
        <AppText variant="h2" style={[styles.questionText, { color: palette.title }]}>
          {gameState.question.text}
        </AppText>
      </View>

      <AppText variant="small" style={{ color: palette.description }}>
        قول إجابة بسرعة، ولو الوقت خلص سلم الموبايل للي بعدك.
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  panel: { padding: Spacing.six, gap: Spacing.four },
  sectionHead: { flexDirection: 'row', alignItems: 'center', gap: Spacing.two },
  categoryGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.two },
  categoryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
    paddingVertical: Spacing.two,
    paddingHorizontal: Spacing.three,
  },
  timerRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: Spacing.two },
  timerValue: { minWidth: 72, textAlign: 'center' },
  questionBox: { padding: Spacing.four, gap: Spacing.two },
  questionText: { lineHeight: 30 },
  explosionPanel: { alignItems: 'center', minHeight: 280, justifyContent: 'center' },
  lastQuestion: { width: '100%', padding: Spacing.four, gap: Spacing.one },
});
