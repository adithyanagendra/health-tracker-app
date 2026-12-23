import { METRICS, MOODS } from '../constants/metrics';
import { parseDateKey } from './dates';

const LOCALE = 'en-GB';
const compactNumberFormat = new Intl.NumberFormat(LOCALE, {
  notation: 'compact',
  maximumFractionDigits: 2,
});

export const EMPTY_VALUE = '—';

export function formatNumber(value, maximumFractionDigits = 0) {
  if (!Number.isFinite(value)) return EMPTY_VALUE;
  return value.toLocaleString(LOCALE, { maximumFractionDigits });
}

export function formatCompactNumber(value) {
  return compactNumberFormat.format(value);
}

export function formatMetric(key, value) {
  if (!Number.isFinite(value)) return EMPTY_VALUE;
  const { unit, decimals } = METRICS[key];
  return `${formatNumber(value, decimals)} ${unit}`;
}

export function formatBloodPressure(systolic, diastolic) {
  if (!Number.isFinite(systolic) || !Number.isFinite(diastolic)) return EMPTY_VALUE;
  return `${Math.round(systolic)}/${Math.round(diastolic)}`;
}

export function formatMood(value) {
  return MOODS.find((mood) => mood.value === value)?.label ?? EMPTY_VALUE;
}

export function formatPercent(value) {
  return `${formatNumber(Math.abs(value), 1)}%`;
}

export function formatCount(count, singular, plural) {
  return `${formatNumber(count)} ${count === 1 ? singular : plural}`;
}

export function formatDate(key, options = { day: 'numeric', month: 'short', year: 'numeric' }) {
  return parseDateKey(key).toLocaleDateString(LOCALE, { ...options, timeZone: 'UTC' });
}

export function formatShortDate(key) {
  return formatDate(key, { day: 'numeric', month: 'short' });
}

export function formatLongDate(key) {
  return formatDate(key, { weekday: 'long', day: 'numeric', month: 'long' });
}

export function getGreeting(hour = new Date().getHours()) {
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
}
