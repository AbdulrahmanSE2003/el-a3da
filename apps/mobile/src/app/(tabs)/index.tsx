import { StyleSheet, View } from 'react-native';

import { Screen } from '@/components/ui/screen';
import { SectionHeader } from '@/components/ui/section-header';
import { ActivityCard, type ActivityCardItem } from '@/components/layout/ActivityCard';
import { AppText } from '@/components/ui/text';
import { useAppTheme } from '@/theme/ThemeContext';
import { Spacing } from '@/theme/spacing';

type Activity = ActivityCardItem;

// Web source of truth: lib/constants.ts (order is preserved).
const ACTIVITIES: Activity[] = [
  {
    number: '01',
    stamp: 'TOPICS',
    title: 'مواضيع وحوارات',
    description: 'سؤال يرمي الخيط... وسيب الباقي على الشلة❕',
    href: '/topics',
    icon: { ios: 'message', android: 'chat_bubble', web: 'chat_bubble' },
    full: true,
  },
  {
    number: '02',
    stamp: 'CHALLENGE',
    title: 'تحديات',
    description: 'الدور على مين النهاردة؟ ⚡',
    href: '/challenges',
    icon: { ios: 'bolt', android: 'bolt', web: 'bolt' },
  },
  {
    number: '03',
    stamp: 'QUESTIONS',
    title: 'شيخ الحارة',
    description: 'أسرار واعترافات.. جاهز للسين وجيم؟ 🕵️‍♂️',
    href: '/sheikh',
    icon: { ios: 'questionmark.circle', android: 'help', web: 'help' },
  },
  {
    number: '04',
    stamp: 'ZAD',
    title: 'زاد القعدة',
    description: 'مش لازم كل الوقت لعب ، خلينا نستفاد بشوية من وقتنا ✨',
    href: '/zad',
    icon: { ios: 'leaf', android: 'potted_plant', web: 'potted_plant' },
    full: true,
  },
  {
    number: '05',
    stamp: 'GAMES',
    title: 'ألعاب',
    description: 'من هنا اللعب والضحك الجد بيبدأ! 🎮',
    href: '/games',
    icon: { ios: 'gamecontroller', android: 'sports_esports', web: 'sports_esports' },
    full: true,
  },
];

export default function HomeScreen() {
  const { theme } = useAppTheme();
  const featured = ACTIVITIES[0];
  const rest = ACTIVITIES.slice(1);

  return (
    <Screen withTabBar contentContainerStyle={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <AppText variant="display" style={{ color: theme.inkGlow }}>القعدة</AppText>
          <View style={[styles.badge, { borderColor: theme.ink, backgroundColor: theme.paperWarm, borderRadius: theme.radiusScale.full }]}>
            <View style={[styles.badgeDot, { backgroundColor: theme.primary, borderRadius: theme.radiusScale.full }]} />
            <AppText variant="smallBold" style={{ color: theme.foreground }}>كل قعدة وليها حكاية</AppText>
          </View>
        </View>
      </View>

      <SectionHeader
        title="النهاردة هنعمل إيه؟"
        subtitle="اختار حاجة تفتح الكلام... أو تولّع القعدة."
      />

      <ActivityCard item={featured} />

      <View style={styles.gridRow}>
        <ActivityCard item={rest[0]} />
        <ActivityCard item={rest[1]} />
      </View>

      <ActivityCard item={rest[2]} />
      <ActivityCard item={rest[3]} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: { gap: Spacing.four },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: Spacing.one,
  },
  headerLeft: { alignItems: 'flex-start', gap: Spacing.half },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
    borderWidth: 1,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.two,
    alignSelf: 'flex-start',
  },
  badgeDot: { width: 8, height: 8 },
  gridRow: {
    flexDirection: 'row',
    gap: Spacing.three,
    width: '100%',
    alignItems: 'stretch',
  },
});
