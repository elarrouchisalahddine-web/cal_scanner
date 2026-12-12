import { StyleSheet, Text, View } from 'react-native';
import { AppColors } from '@/theme/colors';
import { Typography } from '@/theme/typography';
import { formatMoney } from '@/core/utils/currency';
import { ProgressRing } from '@/components/ProgressRing';
import { useOnboardingStore } from '../onboardingStore';
import { StepHeader } from './StepHeader';

// Equivalent of CalorieCalculationWidget: shows the calculated plan.
export function BudgetResultStep() {
  const b = useOnboardingStore((s) => s.budget);
  if (!b) return null;
  const money = (n: number) => formatMoney(n, b.currency);
  const needsShare = b.dailyBudget > 0 ? b.dailyNeeds / b.dailyBudget : 0;

  return (
    <View>
      <StepHeader title={'Your budget\nis ready'} subtitle="You can change it any time from the home screen" />
      <View style={styles.center}>
        <ProgressRing size={180} strokeWidth={14} percent={needsShare} color={AppColors.needs} trackColor={AppColors.wants}>
          <Text style={Typography.displaySmall}>{money(b.dailyBudget)}</Text>
          <Text style={[Typography.titleSmall, { color: AppColors.grey }]}>per day</Text>
        </ProgressRing>
      </View>
      {b.dailyBudget === 0 ? (
        <Text style={[Typography.bodySmall, styles.warn]}>
          Your fixed bills use up your whole income, so there is nothing left to spend day to day. Go back to adjust.
        </Text>
      ) : null}
      <View style={styles.grid}>
        <Row label="Needs per day" value={money(b.dailyNeeds)} color={AppColors.needs} />
        <Row label="Wants per day" value={money(b.dailyWants)} color={AppColors.wants} />
        <Row label="Spendable per month" value={money(b.monthlySpendable)} color={AppColors.orange} />
        <Row label="Savings per month" value={money(b.monthlySavings)} color={AppColors.black} />
      </View>
    </View>
  );
}

function Row({ label, value, color }: { label: string; value: string; color: string }) {
  return (
    <View style={styles.row}>
      <View style={[styles.dot, { backgroundColor: color }]} />
      <Text style={[Typography.bodyMedium, { flex: 1 }]}>{label}</Text>
      <Text style={Typography.headlineSmall}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  center: { alignItems: 'center', marginBottom: 24 },
  warn: { color: AppColors.danger, textAlign: 'center', marginBottom: 16 },
  grid: { backgroundColor: AppColors.white, borderRadius: 16, padding: 16, gap: 12, borderWidth: 0.5, borderColor: AppColors.border },
  row: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  dot: { width: 10, height: 10, borderRadius: 5 },
});
