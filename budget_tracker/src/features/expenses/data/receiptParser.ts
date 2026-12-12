import { fail, ok, type Result } from '@/core/error/failure';
import { isCategory, type Category } from '../domain/expense';

export interface ScannedReceipt {
  name: string;
  amount: number;
  category: Category;
  note?: string;
}

/** Pulls the JSON object out of the model's reply and validates it. */
export function parseReceiptReply(output: unknown): Result<ScannedReceipt> {
  if (typeof output !== 'string') return fail('network', 'Invalid API response', output);
  const match = output.match(/\{[\s\S]*\}/);
  if (!match) return fail('network', 'No receipt details found in the response', output);
  let data: any;
  try {
    data = JSON.parse(match[0]);
  } catch (e) {
    return fail('network', 'Invalid JSON in response', e);
  }
  const amount = Number(data?.amount);
  if (!Number.isFinite(amount) || amount <= 0) {
    return fail('validation', "Couldn't read a total from this receipt", output);
  }
  const category = typeof data.category === 'string' ? data.category.toLowerCase() : 'other';
  return ok({
    name: typeof data.name === 'string' && data.name.trim() ? data.name.trim() : 'Receipt',
    amount: Math.round(amount * 100) / 100,
    category: isCategory(category) ? category : 'other',
    note: typeof data.items === 'string' && data.items.trim() ? data.items.trim() : undefined,
  });
}
