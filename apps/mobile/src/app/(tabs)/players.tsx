import { Screen } from '@/components/ui/screen';
import { PlaceholderScreen } from '@/components/placeholder-screen';

export default function PlayersScreen() {
  return (
    <Screen withTabBar scroll={false}>
      <PlaceholderScreen title="Players" />
    </Screen>
  );
}
