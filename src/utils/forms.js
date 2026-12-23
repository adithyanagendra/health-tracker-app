import { MEASUREMENT_KEYS } from '../constants/metrics';

export function toInputValue(value) {
  return value === null || value === undefined ? '' : String(value);
}

export function toNumberOrNull(value) {
  const text = String(value ?? '').trim();
  return text === '' ? null : Number(text);
}

export function toFormValues(record) {
  return Object.fromEntries(
    Object.entries(record).map(([key, value]) => [key, toInputValue(value)]),
  );
}

export function parseNumberFields(values, keys) {
  return {
    ...values,
    ...Object.fromEntries(keys.map((key) => [key, toNumberOrNull(values[key])])),
  };
}

export function createEntryValues(date) {
  return {
    date,
    ...Object.fromEntries(MEASUREMENT_KEYS.map((key) => [key, ''])),
    mood: '',
    notes: '',
  };
}

export function entryToValues(entry) {
  return { ...createEntryValues(entry.date), ...toFormValues(entry) };
}

export function valuesToEntry(values) {
  return {
    ...parseNumberFields(values, [...MEASUREMENT_KEYS, 'mood']),
    notes: values.notes.trim(),
  };
}
