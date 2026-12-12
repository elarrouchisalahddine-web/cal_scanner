import { View } from 'react-native';
import { OptionCard } from '@/components/OptionCard';
import type { SpendingStyle } from '../../domain/userBudget';
import { useOnboardingStore } from '../onboardingStore';
import { StepHeader } from './StepHeader';

const OPTIONS: { key: SpendingStyle; label: string; subtitle: string; icon: 'leaf-outline' | 'scale-outline' | 'sparkles-outline' }[] = [
  { key: 'frugal', label: 'Frugal', subtitle: 'Mostly essentials, few treats', icon: 'leaf-outline' },
  { key: 'balanced', label: 'Balanced', subtitle: 'Essentials first, some fun', icon: 'scale-outline' },
  { key: 'comfortable', label: 'Comfortable', subtitle: 'Dining out and treats often', icon: 'sparkles-outline' },
];

export function StyleStep() {
  const value = useOnboardingStore((s) => s.spendingStyle);
  const set = useOnboardingStore((s) => s.setSpendingStyle);
  return (
    <View>
      <StepHeader title={'How do you\nlike to spend?'} subtitle="This sets how your daily budget splits between needs and wants" />
      <View style={{ gap: 8 }}>
        {OPTIONS.map((o) => (
          <OptionCard key={o.key} icon={o.icon} label={o.label} subtitle={o.subtitle} selected={value === o.key} onPress={() => set(o.key)} />
        ))}
      </View>
    </View>
  );
}
