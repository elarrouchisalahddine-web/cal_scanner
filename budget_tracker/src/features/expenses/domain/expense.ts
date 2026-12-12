export type BudgetBucket = 'needs' | 'wants';

export const CATEGORIES = {
  groceries: { label: 'Groceries', icon: 'cart-outline', bucket: 'needs' },
  housing: { label: 'Housing', icon: 'home-outline', bucket: 'needs' },
  bills: { label: 'Bills', icon: 'flash-outline', bucket: 'needs' },
  transport: { label: 'Transport', icon: 'car-outline', bucket: 'needs' },
  health: { label: 'Health', icon: 'medkit-outline', bucket: 'needs' },
  dining: { label: 'Dining', icon: 'restaurant-outline', bucket: 'wants' },
  shopping: { label: 'Shopping', icon: 'bag-handle-outline', bucket: 'wants' },
  entertainment: { label: 'Fun', icon: 'film-outline', bucket: 'wants' },
  other: { label: 'Other', icon: 'ellipsis-horizontal', bucket: 'wants' },
} as const satisfies Record<string, { label: string; icon: string; bucket: BudgetBucket }>;

export type Category = keyof typeof CATEGORIES;
export const CATEGORY_KEYS = Object.keys(CATEGORIES) as Category[];

export const isCategory = (v: unknown): v is Category =>
  typeof v === 'string' && v in CATEGORIES;

export interface Expense {
  id: string;
  name: string;
  amount: number;
  category: Category;
  note?: string;
  timestamp: string; // ISO string, so it stores cleanly as JSON
}

export const bucketOf = (e: Pick<Expense, 'category'>): BudgetBucket => CATEGORIES[e.category].bucket;

export const newExpenseId = () => `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
