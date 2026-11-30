import { StyleSheet, View } from 'react-native';

import { Screen } from '@/components/ui/screen';
import { AppText } from '@/components/ui/text';
import { GameCard } from '@/components/games/GameCard';
import { GAMES_LIST } from '@/features/games/data/games';
import { useAppTheme } from '@/theme/ThemeContext';
import { Spacing } from '@/theme/spacing';

export default function GamesScreen() {
  const { theme } = useAppTheme();

  return (
    <Screen withTabBar contentContainerStyle={styles.container}>
      <View style={styles.header}>
        <AppText variant="label" style={{ color: theme.primary }}>اختاروا لعبتكم 🎲</AppText>
        <AppText variant="h1" style={{ color: theme.foreground }}>ألعاب القعدة</AppText>
        <AppText variant="small" style={[styles.blurb, { color: theme.inkSoft }]}>
          كل لعبة ليها جوها وقوانينها.. اختاروا اللي يظبط مود قعدتكم الليلة! 🔥
        </AppText>
      </View>

      <View style={styles.list}>
        {GAMES_LIST.map((game) => (
          <GameCard key={game.id} game={game} />
        ))}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: { gap: Spacing.six },
  header: { gap: Spacing.one },
  blurb: { lineHeight: 24 },
  list: { gap: Spacing.four },
});
