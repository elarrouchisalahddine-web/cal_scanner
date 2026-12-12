export const CURRENCIES = [
  { code: 'USD', label: 'US Dollar', symbol: '$' },
  { code: 'EUR', label: 'Euro', symbol: '€' },
  { code: 'GBP', label: 'British Pound', symbol: '£' },
  { code: 'MAD', label: 'Moroccan Dirham', symbol: 'DH' },
  { code: 'CAD', label: 'Canadian Dollar', symbol: 'CA$' },
] as const;

export type CurrencyCode = (typeof CURRENCIES)[number]['code'];

export function formatMoney(amount: number, currency: CurrencyCode, decimals = 0): string {
  try {
    return new Intl.NumberFormat(undefined, {
      style: 'currency',
      currency,
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    }).format(amount);
  } catch {
    const symbol = CURRENCIES.find((c) => c.code === currency)?.symbol ?? currency;
    return `${symbol}${amount.toFixed(decimals)}`;
  }
}

/** Parses user input such as "1,234.50" or "1234,5". Returns NaN when invalid. */
export function parseAmount(input: string): number {
  const cleaned = input.replace(/[^0-9.,]/g, '');
  if (!cleaned) return NaN;
  const lastSep = Math.max(cleaned.lastIndexOf('.'), cleaned.lastIndexOf(','));
  const decimals = lastSep >= 0 ? cleaned.length - lastSep - 1 : 0;
  // A separator followed by 1-2 digits is a decimal point; otherwise it's grouping.
  if (lastSep >= 0 && decimals > 0 && decimals <= 2) {
    const whole = cleaned.slice(0, lastSep).replace(/[.,]/g, '');
    return Number(`${whole}.${cleaned.slice(lastSep + 1)}`);
  }
  return Number(cleaned.replace(/[.,]/g, ''));
}
