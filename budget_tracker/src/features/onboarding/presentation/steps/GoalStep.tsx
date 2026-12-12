import { View } from 'react-native';
import { OptionCard } from '@/components/OptionCard';
import type { FinancialGoal } from '../../domain/userBudget';
import { useOnboardingStore } from '../onboardingStore';
import { StepHeader } from './StepHeader';

const OPTIONS: { key: FinancialGoal; label: string; subtitle: string; icon: 'trending-up-outline' | 'card-outline' | 'shield-checkmark-outline' }[] = [
  { key: 'save_more', label: 'Save more', subtitle: 'Put 30% of income aside', icon: 'trending-up-outline' },
  { key: 'pay_debt', label: 'Pay off debt', subtitle: 'Set 25% aside for repayments', icon: 'card-outline' },
  { key: 'stay_balanced', label: 'Stay balanced', subtitle: 'Classic 20% savings', icon: 'shield-checkmark-outline' },
];

export function GoalStep() {
  const value = useOnboardingStore((s) => s.goal);
  const set = useOnboardingStore((s) => s.setGoal);
  return (
    <View>
      <StepHeader title={"What's your\nmoney goal?"} subtitle="We'll set aside savings before your daily budget" />
      <View style={{ gap: 8 }}>
        {OPTIONS.map((o) => (
          <OptionCard key={o.key} icon={o.icon} label={o.label} subtitle={o.subtitle} selected={value === o.key} onPress={() => set(o.key)} />
        ))}
      </View>
    </View>
  );
}
