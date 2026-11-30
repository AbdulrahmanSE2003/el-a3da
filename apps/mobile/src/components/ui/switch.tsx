import { Switch as RNSwitch } from 'react-native';

import { useAppTheme } from '@/theme/ThemeContext';

type SwitchProps = { value: boolean; onValueChange: (v: boolean) => void; disabled?: boolean };

export function Switch({ value, onValueChange, disabled }: SwitchProps) {
  const { theme } = useAppTheme();
  return (
    <RNSwitch
      value={value}
      onValueChange={onValueChange}
      disabled={disabled}
      ios_backgroundColor={theme.border}
      trackColor={{ false: theme.border, true: theme.primary }}
      thumbColor={theme.surface}
    />
  );
}
