/// <reference types="node" />
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { calculateBudget } from './calculateBudget';

test('splits income into savings and a daily budget', () => {
  const g = calculateBudget({
    currency: 'USD', monthlyIncome: 4000, fixedBills: 1500,
    spendingStyle: 'balanced', goal: 'stay_balanced',
  });
  assert.equal(g.monthlySavings, 800);
  assert.equal(g.monthlySpendable, 1700);
  assert.equal(g.dailyBudget, 55.92);
  assert.equal(Math.round((g.dailyNeeds + g.dailyWants) * 100) / 100, g.dailyBudget);
});

test('savings never exceed what is left after bills', () => {
  const g = calculateBudget({
    currency: 'USD', monthlyIncome: 2000, fixedBills: 1900,
    spendingStyle: 'frugal', goal: 'save_more',
  });
  assert.equal(g.monthlySavings, 100);
  assert.equal(g.monthlySpendable, 0);
  assert.equal(g.dailyBudget, 0);
});

test('bills above income give a zero budget, not a negative one', () => {
  const g = calculateBudget({
    currency: 'EUR', monthlyIncome: 1000, fixedBills: 1500,
    spendingStyle: 'comfortable', goal: 'pay_debt',
  });
  assert.equal(g.monthlySavings, 0);
  assert.equal(g.dailyBudget, 0);
});
