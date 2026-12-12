import AsyncStorage from '@react-native-async-storage/async-storage';
import type { Expense } from '../domain/expense';

const KEY = 'expense_log';

export const expenseLocalDataSource = {
  async readAll(): Promise<Expense[]> {
    const raw = await AsyncStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as Expense[]) : [];
  },
  async writeAll(list: Expense[]): Promise<void> {
    await AsyncStorage.setItem(KEY, JSON.stringify(list));
  },
};
