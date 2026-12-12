import { fail, ok, type Result } from '@/core/error/failure';
import type { Expense } from '../domain/expense';
import { expenseLocalDataSource as local } from './expenseLocalDataSource';

// Repository: add / update / delete / list (AddFood, UpdateFood, DeleteFood use cases).
async function mutate(fn: (list: Expense[]) => Expense[]): Promise<Result<Expense[]>> {
  try {
    const next = fn(await local.readAll());
    await local.writeAll(next);
    return ok(next);
  } catch (e) {
    return fail('cache', 'Could not save your expenses', e);
  }
}

export const expenseRepository = {
  async getAll(): Promise<Result<Expense[]>> {
    try {
      return ok(await local.readAll());
    } catch (e) {
      return fail('cache', 'Could not load your expenses', e);
    }
  },
  add: (e: Expense) => mutate((list) => [...list, e]),
  update: (e: Expense) => mutate((list) => list.map((x) => (x.id === e.id ? e : x))),
  remove: (id: string) => mutate((list) => list.filter((x) => x.id !== id)),
};
