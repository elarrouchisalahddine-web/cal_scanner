import { StyleSheet, Text, View } from 'react-native';
import { AppColors } from '@/theme/colors';
import { Typography } from '@/theme/typography';
import { formatMoney } from '@/core/utils/currency';
import { daysInMonth } from '@/core/utils/dates';
import { ProgressRing } from '@/components/ProgressRing';
import type { UserBudget } from '@/features/onboarding/domain/userBudget';
import type { DaySummary } from '../../domain/summaries';
import { BucketIndicator } from './BucketIndicator';

// Big "spent of daily budget" ring + Needs / Wants / This month rings (DailyTracker in Flutter).
export function DailyTracker({ summary, budget, date }: { summary: DaySummary; budget: UserBudget; date: Date }) {
  const money = (n: number) => formatMoney(n, budget.currency);
  const ratio = (v: number, goal: number) => (goal > 0 ? v / goal : v > 0 ? 2 : 0);

  const remaining = budget.dailyBudget - summary.total;
  const over = remaining < 0;
  // Month-to-date goal pro-rated to the selected day.
  const monthGoal = (budget.monthlySpendable / daysInMonth(date)) * date.getDate();

  return (
    <View>
      <View style={styles.center}>
        <ProgressRing
          size={200}
          strokeWidth={14}
          percent={ratio(summary.total, budget.dailyBudget)}
          color={over ? AppColors.danger : AppColors.orange}
        >
          <Text
            style={[Typography.displayLarge, styles.amount, money(summary.total).length > 8 && { fontSize: 28, lineHeight: 34 }]}
            numberOfLines={1}
            adjustsFontSizeToFit
          >
            {money(summary.total)}
          </Text>
          <Text style={[Typography.titleMedium, { color: AppColors.grey }]}>
            of {money(budget.dailyBudget)} today
          </Text>
        </ProgressRing>
        <Text style={[Typography.titleMedium, styles.remaining, over && { color: AppColors.danger }]}>
          {over ? `${money(-remaining)} over budget` : `${money(remaining)} left to spend`}
        </Text>
      </View>
      <View style={styles.row}>
        <BucketIndicator
          label="Needs" color={AppColors.needs}
          value={money(summary.needs)} goal={money(budget.dailyNeeds)}
          percent={ratio(summary.needs, budget.dailyNeeds)}
        />
        <BucketIndicator
          label="Wants" color={AppColors.wants}
          value={money(summary.wants)} goal={money(budget.dailyWants)}
          percent={ratio(summary.wants, budget.dailyWants)}
        />
        <BucketIndicator
          label="This month" color={AppColors.month}
          value={money(summary.monthToDate)} goal={money(monthGoal)}
          percent={ratio(summary.monthToDate, monthGoal)}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  center: { alignItems: 'center' },
  amount: { fontSize: 36, lineHeight: 42, maxWidth: 160, textAlign: 'center' },
  remaining: { marginTop: 10, color: AppColors.grey },
  row: { flexDirection: 'row', marginTop: 24, paddingHorizontal: 10 },
});
