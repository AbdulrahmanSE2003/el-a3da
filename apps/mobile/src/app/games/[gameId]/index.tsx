import type { ReactNode } from 'react';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import { SymbolView } from 'expo-symbols';

import { GAME_ICONS } from '@/components/games/GameCard';
import { Button } from '@/components/ui/button';
import { Screen } from '@/components/ui/screen';
import { AppText } from '@/components/ui/text';
import { BombGame } from '@/features/games/bomb/BombGame';
import {
  getGameById,
  isGameAvailable,
  type GameItem,
} from '@/features/games/data/games';
import { GAME_THEMES, type GamePalette } from '@/features/games/lib/gameTheme';
import { useAppTheme } from '@/theme/ThemeContext';
import { Spacing } from '@/theme/spacing';
import type { PlatformSymbol } from '@/theme/symbols';

const BACK_ICON: PlatformSymbol = { ios: 'arrow.right', android: 'arrow_back', web: 'arrow_back' };
const LOCK_ICON: PlatformSymbol = { ios: 'lock', android: 'lock', web: 'lock' };

const MOBILE_UNAVAILABLE_REASONS: Record<string, string> = {
  casino:
    'كافيه الألعاب محتاج قائمة لاعبين ومحرك موبايل خاص؛ النسخة دي لسه ما وصلتش للعب الفعلي.',
  'amir-el-zalam':
    'أمير الظلام محتاج قائمة لاعبين وتوزيع أدوار؛ النسخة دي لسه ما وصلتش للعب الفعلي.',
  bekasa: 'بكاسة لسه بتتظبط، مفيش لعب متاح هنا.',
};

const DEFAULT_UNAVAILABLE_REASON = 'اللعب الفعلي لسه غير متاح في نسخة الموبايل.';

function GameFrame({ children }: { children: ReactNode }) {
  const router = useRouter();
  const { theme } = useAppTheme();

  return (
    <Screen contentContainerStyle={styles.container}>
      <View style={styles.header}>
        <Button
          title="رجوع"
          variant="outline"
          size="sm"
          icon={<SymbolView name={BACK_ICON} size={16} tintColor={theme.foreground} />}
          onPress={() => router.back()}
        />
        <AppText variant="label" mono style={{ color: theme.primary }}>GAME</AppText>
      </View>
      {children}
    </Screen>
  );
}

function MissingGame() {
  const { theme } = useAppTheme();

  return (
    <GameFrame>
      <View style={styles.messageBox}>
        <AppText variant="h2" style={{ color: theme.foreground }}>اللعبة غير موجودة</AppText>
        <AppText variant="small" style={{ color: theme.inkSoft }}>ما لقينا لعبة بالاسم ده.</AppText>
      </View>
    </GameFrame>
  );
}

function UnavailableGame({
  game,
  palette,
  reason,
}: {
  game: GameItem;
  palette: GamePalette;
  reason: string;
}) {
  const { theme } = useAppTheme();
  const gameShadow = theme.shadows.game;

  return (
    <GameFrame>
      <View
        style={[
          styles.hero,
          {
            backgroundColor: palette.card,
            borderColor: palette.border,
            borderRadius: theme.radiusScale.md,
            borderWidth: theme.borderWidth.thin,
            shadowColor: palette.shadow,
            shadowOffset: { width: gameShadow.offset, height: gameShadow.offset },
            shadowOpacity: 1,
            shadowRadius: 0,
            elevation: gameShadow.elevation,
          },
        ]}
      >
        <SymbolView name={GAME_ICONS[game.icon]} size={28} tintColor={palette.iconForeground} />
        <AppText variant="h1" style={[styles.title, { color: palette.title }]}>{game.title}</AppText>
        <AppText variant="body" style={[styles.description, { color: palette.description }]}>
          {game.description}
        </AppText>
        <View
          style={[
            styles.statusPill,
            {
              backgroundColor: palette.disabledBackground,
              borderRadius: theme.radiusScale.full,
            },
          ]}
        >
          <AppText variant="caption" style={{ color: palette.disabledForeground }}>
            غير متاحة في الموبايل
          </AppText>
        </View>
      </View>

      <View
        style={[
          styles.reasonCard,
          {
            backgroundColor: theme.card,
            borderColor: theme.border,
            borderRadius: theme.radiusScale.sm,
            borderWidth: theme.borderWidth.thin,
          },
        ]}
      >
        <SymbolView name={LOCK_ICON} size={22} tintColor={theme.inkSoft} />
        <AppText variant="body" style={{ color: theme.foreground }}>{reason}</AppText>
      </View>
    </GameFrame>
  );
}

function PlayableBombGame({ game, palette }: { game: GameItem; palette: GamePalette }) {
  return (
    <GameFrame>
      <View style={styles.playTitleRow}>
        <SymbolView name={GAME_ICONS[game.icon]} size={24} tintColor={palette.iconForeground} />
        <AppText variant="h2" style={{ color: palette.title }}>{game.title}</AppText>
      </View>
      <BombGame palette={palette} />
    </GameFrame>
  );
}

export default function GameScreen() {
  const { gameId } = useLocalSearchParams<{ gameId: string | string[] }>();
  const id = Array.isArray(gameId) ? gameId[0] : gameId;
  const game = getGameById(id);

  if (!game) return <MissingGame />;

  const palette = GAME_THEMES[game.theme];
  const reason = MOBILE_UNAVAILABLE_REASONS[game.id] ?? DEFAULT_UNAVAILABLE_REASON;

  if (!isGameAvailable(game) || game.id !== 'bomb') {
    return <UnavailableGame game={game} palette={palette} reason={reason} />;
  }

  return <PlayableBombGame game={game} palette={palette} />;
}

const styles = StyleSheet.create({
  container: { gap: Spacing.six },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: Spacing.three },
  hero: { padding: Spacing.six, gap: Spacing.three, minHeight: 220, justifyContent: 'center' },
  title: { textAlign: 'center' },
  description: { textAlign: 'center', lineHeight: 24 },
  statusPill: { alignSelf: 'center', paddingHorizontal: Spacing.three, paddingVertical: Spacing.one },
  reasonCard: { flexDirection: 'row', alignItems: 'flex-start', gap: Spacing.three, padding: Spacing.five },
  messageBox: { gap: Spacing.two },
  playTitleRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.two },
});
