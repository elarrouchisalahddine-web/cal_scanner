import { isSameDay, isSameMonth } from '@/core/utils/dates';
import { bucketOf, type Expense } from './expense';

// Use cases: get daily log + totals (GetDailyFoodLog / totals in FoodLogCubit).
export const expensesForDay = (all: Expense[], day: Date) =>
  all
    .filter((e) => isSameDay(new Date(e.timestamp), day))
    .sort((a, b) => b.timestamp.localeCompare(a.timestamp));

export interface DaySummary {
  total: number;
  needs: number;
  wants: number;
  monthToDate: number;
}

export function summarize(all: Expense[], day: Date): DaySummary {
  const today = expensesForDay(all, day);
  const sum = (list: Expense[]) => list.reduce((acc, e) => acc + e.amount, 0);
  const endOfDay = new Date(day.getFullYear(), day.getMonth(), day.getDate() + 1);
  const month = all.filter((e) => {
    const d = new Date(e.timestamp);
    return isSameMonth(d, day) && d < endOfDay;
  });
  return {
    total: sum(today),
    needs: sum(today.filter((e) => bucketOf(e) === 'needs')),
    wants: sum(today.filter((e) => bucketOf(e) === 'wants')),
    monthToDate: sum(month),
  };
}
