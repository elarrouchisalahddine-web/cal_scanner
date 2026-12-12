import type { CurrencyCode } from '@/core/utils/currency';

export type SpendingStyle = 'frugal' | 'balanced' | 'comfortable';
export type FinancialGoal = 'save_more' | 'pay_debt' | 'stay_balanced';

/** What the user tells us during onboarding (like gender/age/height/activity/goal). */
export interface UserProfile {
  currency: CurrencyCode;
  monthlyIncome: number;
  fixedBills: number;
  spendingStyle: SpendingStyle;
  goal: FinancialGoal;
}

/** What we calculate from it (like estimatedCalories + macro goals). */
export interface BudgetGoals {
  monthlySavings: number;
  monthlySpendable: number;
  dailyBudget: number;
  dailyNeeds: number;
  dailyWants: number;
}

export interface UserBudget extends UserProfile, BudgetGoals {}
