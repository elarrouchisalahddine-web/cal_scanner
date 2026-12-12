import { create } from 'zustand';
import { startOfDay } from '@/core/utils/dates';
import type { Expense } from '../domain/expense';
import { expenseRepository } from '../data/expenseRepository';

// Equivalent of FoodLogCubit.
interface ExpenseLogState {
  all: Expense[];
  selectedDate: Date;
  isLoading: boolean;
  error: string | null;
  load: () => Promise<void>;
  selectDate: (d: Date) => void;
  add: (e: Expense) => Promise<boolean>;
  update: (e: Expense) => Promise<boolean>;
  remove: (id: string) => Promise<boolean>;
}

export const useExpenseLog = create<ExpenseLogState>((set) => {
  const apply = async (p: ReturnType<typeof expenseRepository.add>) => {
    const r = await p;
    if (r.ok) set({ all: r.value, error: null });
    else set({ error: r.error.message });
    return r.ok;
  };
  return {
    all: [],
    selectedDate: startOfDay(new Date()),
    isLoading: true,
    error: null,
    load: async () => {
      set({ isLoading: true });
      const r = await expenseRepository.getAll();
      set(r.ok ? { all: r.value, isLoading: false, error: null } : { isLoading: false, error: r.error.message });
    },
    selectDate: (d) => set({ selectedDate: startOfDay(d) }),
    add: (e) => apply(expenseRepository.add(e)),
    update: (e) => apply(expenseRepository.update(e)),
    remove: (id) => apply(expenseRepository.remove(id)),
  };
});
