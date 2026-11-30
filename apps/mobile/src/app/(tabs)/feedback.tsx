import { Screen } from '@/components/ui/screen';
import { PlaceholderScreen } from '@/components/placeholder-screen';

export default function FeedbackScreen() {
  return (
    <Screen withTabBar scroll={false}>
      <PlaceholderScreen title="Feedback" />
    </Screen>
  );
}
