import { addDays } from './dates';
import { filterByDateRange, getPeriodStart } from './entries';

const HIGHER_IS_BETTER = { steps: true, sleep: true, water: true, mood: true, heartRate: false };
const NEUTRAL_CHANGE_PERCENT = 0.5;

export function average(values) {
  const numbers = values.filter(Number.isFinite);
  if (numbers.length === 0) return null;
  return numbers.reduce((sum, value) => sum + value, 0) / numbers.length;
}

export function averageOf(entries, key) {
  return average(entries.map((entry) => entry[key]));
}

export function percentChange(current, previous) {
  if (!Number.isFinite(current) || !Number.isFinite(previous) || previous === 0) return null;
  return ((current - previous) / Math.abs(previous)) * 100;
}

export function comparePeriods(entries, keys, days, endDate) {
  const currentStart = getPeriodStart(endDate, days);
  const previousEnd = addDays(currentStart, -1);
  const previousStart = getPeriodStart(previousEnd, days);
  const currentEntries = filterByDateRange(entries, currentStart, endDate);
  const previousEntries = filterByDateRange(entries, previousStart, previousEnd);

  return Object.fromEntries(
    keys.map((key) => {
      const current = averageOf(currentEntries, key);
      const previous = averageOf(previousEntries, key);
      return [key, { current, previous, change: percentChange(current, previous) }];
    }),
  );
}

export function getChangeTone(key, change, { current, targetWeight } = {}) {
  if (!Number.isFinite(change) || Math.abs(change) < NEUTRAL_CHANGE_PERCENT) return 'neutral';

  let higherIsBetter = HIGHER_IS_BETTER[key];
  if (key === 'weight') {
    if (!Number.isFinite(current) || !Number.isFinite(targetWeight)) return 'neutral';
    higherIsBetter = current < targetWeight;
  }

  if (higherIsBetter === undefined) return 'neutral';
  return change > 0 === higherIsBetter ? 'positive' : 'negative';
}
