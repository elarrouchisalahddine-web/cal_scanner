import { isSameDay } from '@/core/utils/dates';

/** New expenses go on the day selected in the date strip (now, if it's today). */
export function timestampFor(selectedDate: Date, now = new Date()): string {
  if (isSameDay(selectedDate, now)) return now.toISOString();
  const d = new Date(selectedDate);
  d.setHours(12, 0, 0, 0);
  return d.toISOString();
}
