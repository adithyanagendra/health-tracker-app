import { addDays, getDateRange } from './dates';

export function sortByDate(entries) {
  return [...entries].sort((a, b) => a.date.localeCompare(b.date));
}

export function findEntry(entries, date) {
  return entries.find((entry) => entry.date === date) ?? null;
}

export function getPeriodStart(endDate, days) {
  return addDays(endDate, -(days - 1));
}

export function filterByDateRange(entries, from, to) {
  return entries.filter((entry) => (!from || entry.date >= from) && (!to || entry.date <= to));
}

export function getLatestValue(entries, key) {
  const entry = entries.findLast((item) => Number.isFinite(item[key]));
  return entry ? { value: entry[key], date: entry.date } : null;
}

export function toDailySeries(entries, startDate, endDate) {
  const entriesByDate = new Map(entries.map((entry) => [entry.date, entry]));
  return getDateRange(startDate, endDate).map((date) => entriesByDate.get(date) ?? { date });
}

function compareValues(left, right, sign) {
  const hasLeft = Number.isFinite(left);
  const hasRight = Number.isFinite(right);
  if (hasLeft && hasRight) return (left - right) * sign;
  if (hasLeft) return -1;
  if (hasRight) return 1;
  return 0;
}

export function sortEntries(entries, { key, direction }) {
  const sign = direction === 'asc' ? 1 : -1;
  return [...entries].sort((a, b) =>
    key === 'date' ? a.date.localeCompare(b.date) * sign : compareValues(a[key], b[key], sign),
  );
}
