import { describe, expect, it } from 'vitest';
import {
  EMPTY_VALUE,
  formatBloodPressure,
  formatCount,
  formatDate,
  formatMetric,
  formatMood,
  getGreeting,
} from './format';

describe('formatMetric', () => {
  it('formats a value with its unit and precision', () => {
    expect(formatMetric('weight', 72.46)).toBe('72.5 kg');
    expect(formatMetric('steps', 10234)).toBe('10,234 steps');
  });

  it('shows a placeholder for missing values', () => {
    expect(formatMetric('sleep', null)).toBe(EMPTY_VALUE);
  });
});

describe('formatBloodPressure', () => {
  it('joins systolic and diastolic readings', () => {
    expect(formatBloodPressure(118, 76)).toBe('118/76');
    expect(formatBloodPressure(118, null)).toBe(EMPTY_VALUE);
  });
});

describe('formatMood', () => {
  it('maps a score to its label', () => {
    expect(formatMood(4)).toBe('Good');
    expect(formatMood(null)).toBe(EMPTY_VALUE);
  });
});

describe('formatCount', () => {
  it('pluralises the noun', () => {
    expect(formatCount(1, 'entry', 'entries')).toBe('1 entry');
    expect(formatCount(12, 'entry', 'entries')).toBe('12 entries');
  });
});

describe('formatDate', () => {
  it('formats a date key without shifting it across time zones', () => {
    expect(formatDate('2026-03-01')).toBe('1 Mar 2026');
  });
});

describe('getGreeting', () => {
  it.each([
    [6, 'Good morning'],
    [13, 'Good afternoon'],
    [20, 'Good evening'],
  ])('greets at %i:00 with "%s"', (hour, greeting) => {
    expect(getGreeting(hour)).toBe(greeting);
  });
});
