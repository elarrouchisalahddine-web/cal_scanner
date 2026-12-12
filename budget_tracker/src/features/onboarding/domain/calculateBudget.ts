import type { BudgetGoals, FinancialGoal, SpendingStyle, UserProfile } from './userBudget';

// Savings share of income, by goal (based on the 50/30/20 rule, nudged by goal).
export const SAVINGS_RATE: Record<FinancialGoal, number> = {
  save_more: 0.3,
  pay_debt: 0.25,
  stay_balanced: 0.2,
};

// Share of day-to-day (variable) spending that goes to "wants", by lifestyle.
export const WANTS_SHARE: Record<SpendingStyle, number> = {
  frugal: 0.3,
  balanced: 0.4,
  comfortable: 0.5,
};

const AVG_DAYS_PER_MONTH = 30.4;

const round2 = (n: number) => Math.round(n * 100) / 100;

/**
 * Turns income, fixed bills, lifestyle and goal into a monthly savings target
 * and a daily spending budget split into needs and wants.
 * Fixed bills come out of income first, then savings; the rest is spendable.
 */
export function calculateBudget(profile: UserProfile): BudgetGoals {
  const income = Math.max(0, profile.monthlyIncome || 0);
  const bills = Math.max(0, profile.fixedBills || 0);

  const afterBills = Math.max(0, income - bills);
  const monthlySavings = Math.min(afterBills, income * SAVINGS_RATE[profile.goal]);
  const monthlySpendable = afterBills - monthlySavings;

  const dailyBudget = monthlySpendable / AVG_DAYS_PER_MONTH;
  const dailyWants = dailyBudget * WANTS_SHARE[profile.spendingStyle];

  return {
    monthlySavings: round2(monthlySavings),
    monthlySpendable: round2(monthlySpendable),
    dailyBudget: round2(dailyBudget),
    dailyNeeds: round2(dailyBudget - dailyWants),
    dailyWants: round2(dailyWants),
  };
}
