import { View } from 'react-native';
import { OptionCard } from '@/components/OptionCard';
import { CURRENCIES } from '@/core/utils/currency';
import { useOnboardingStore } from '../onboardingStore';
import { StepHeader } from './StepHeader';

export function CurrencyStep() {
  const currency = useOnboardingStore((s) => s.currency);
  const setCurrency = useOnboardingStore((s) => s.setCurrency);
  return (
    <View>
      <StepHeader title={'Which currency\ndo you use?'} subtitle="All your budgets and expenses will use it" />
      <View style={{ gap: 8 }}>
        {CURRENCIES.map((c) => (
          <OptionCard
            key={c.code}
            leading={c.symbol}
            label={c.label}
            subtitle={c.code}
            selected={currency === c.code}
            onPress={() => setCurrency(c.code)}
          />
        ))}
      </View>
    </View>
  );
}
