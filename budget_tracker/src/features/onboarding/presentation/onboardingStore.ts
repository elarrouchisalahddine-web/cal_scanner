import { create } from 'zustand';
import { parseAmount, type CurrencyCode } from "@/core/utils/currency";
import { calculateBudget } from '../domain/calculateBudget';
import type { FinancialGoal, SpendingStyle, UserBudget } from '../domain/userBudget';
import { onboardingRepository } from '../data/onboardingRepository';

// Equivalent of OnboardingCubit: holds answers, then saves and calculates.
interface OnboardingState {
  currency: CurrencyCode;
  monthlyIncome: string;
  fixedBills: string;
  spendingStyle: SpendingStyle;
  goal: FinancialGoal;
  budget: UserBudget | null;
  loaded: boolean;
  setCurrency: (c: CurrencyCode) => void;
  setMonthlyIncome: (v: string) => void;
  setFixedBills: (v: string) => void;
  setSpendingStyle: (s: SpendingStyle) => void;
  setGoal: (g: FinancialGoal) => void;
  loadExisting: () => Promise<void>;
  saveAndCalculate: () => Promise<UserBudget>;
  complete: () => Promise<void>;
}

export const useOnboardingStore = create<OnboardingState>((set, get) => ({
  currency: 'USD',
  monthlyIncome: '',
  fixedBills: '',
  spendingStyle: 'balanced',
  goal: 'stay_balanced',
  budget: null,
  loaded: false,
  setCurrency: (currency) => set({ currency }),
  setMonthlyIncome: (monthlyIncome) => set({ monthlyIncome }),
  setFixedBills: (fixedBills) => set({ fixedBills }),
  setSpendingStyle: (spendingStyle) => set({ spendingStyle }),
  setGoal: (goal) => set({ goal }),

  loadExisting: async () => {
    const b = await onboardingRepository.getUserBudget();
    if (!b) return set({ loaded: true });
    set({
      loaded: true,
      currency: b.currency,
      monthlyIncome: String(b.monthlyIncome),
      fixedBills: String(b.fixedBills),
      spendingStyle: b.spendingStyle,
      goal: b.goal,
      budget: b,
    });
  },

  saveAndCalculate: async () => {
    const s = get();
    const profile = {
      currency: s.currency,
      monthlyIncome: parseAmount(s.monthlyIncome) || 0,
      fixedBills: parseAmount(s.fixedBills) || 0,
      spendingStyle: s.spendingStyle,
      goal: s.goal,
    };
    const budget: UserBudget = { ...profile, ...calculateBudget(profile) };
    await onboardingRepository.saveUserBudget(budget);
    set({ budget });
    return budget;
  },

  complete: () => onboardingRepository.markOnboardingComplete(),
}));
