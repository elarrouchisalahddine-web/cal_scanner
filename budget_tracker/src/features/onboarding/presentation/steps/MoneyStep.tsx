import { StyleSheet, Text, TextInput, View } from 'react-native';
import { AppColors } from '@/theme/colors';
import { Fonts, Typography } from '@/theme/typography';
import { CURRENCIES } from '@/core/utils/currency';
import { useOnboardingStore } from '../onboardingStore';
import { StepHeader } from './StepHeader';

interface Props {
  field: 'monthlyIncome' | 'fixedBills';
  title: string;
  subtitle: string;
  hint: string;
}

// Big number input, used for income and fixed bills (like the age/height/weight pickers).
export function MoneyStep({ field, title, subtitle, hint }: Props) {
  const value = useOnboardingStore((s) => s[field]);
  const currency = useOnboardingStore((s) => s.currency);
  const set = useOnboardingStore((s) => (field === 'monthlyIncome' ? s.setMonthlyIncome : s.setFixedBills));
  const symbol = CURRENCIES.find((c) => c.code === currency)?.symbol ?? currency;

  return (
    <View>
      <StepHeader title={title} subtitle={subtitle} />
      <View style={styles.box}>
        <Text style={styles.symbol}>{symbol}</Text>
        <TextInput
          style={styles.input}
          value={value}
          onChangeText={(v) => set(v.replace(/[^0-9.,]/g, ''))}
          placeholder="0"
          placeholderTextColor={AppColors.primaryGrey}
          keyboardType="decimal-pad"
          autoFocus
          accessibilityLabel={title.replace('\n', ' ')}
        />
        <Text style={[Typography.titleMedium, { color: AppColors.grey }]}>per month</Text>
      </View>
      <Text style={[Typography.bodySmall, styles.hint]}>{hint}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    backgroundColor: AppColors.white, borderRadius: 16, borderWidth: 0.5, borderColor: AppColors.border,
    alignItems: 'center', paddingVertical: 28, gap: 4,
  },
  symbol: { fontFamily: Fonts.semiBold, fontSize: 22, color: AppColors.grey },
  input: { fontFamily: Fonts.bold, fontSize: 48, color: AppColors.black, textAlign: 'center', minWidth: 160 },
  hint: { color: AppColors.grey, marginTop: 14, textAlign: 'center' },
});
