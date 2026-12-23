import { describe, expect, it } from 'vitest';
import {
  addDays,
  daysBetween,
  getDateRange,
  isValidDateKey,
  isWeekend,
  toDateKey,
} from './dates';

describe('toDateKey', () => {
  it('formats a local date as YYYY-MM-DD', () => {
    expect(toDateKey(new Date(2026, 0, 5))).toBe('2026-01-05');
  });
});

describe('isValidDateKey', () => {
  const invalidKeys = ['2023-02-29', '2026-13-01', '2026-1-5', 'yesterday', '', null];

  it('accepts real calendar dates', () => {
    expect(isValidDateKey('2024-02-29')).toBe(true);
  });

  it.each(invalidKeys)('rejects %j', (value) => {
    expect(isValidDateKey(value)).toBe(false);
  });
});

describe('addDays', () => {
  it('moves across month and year boundaries', () => {
    expect(addDays('2026-12-31', 1)).toBe('2027-01-01');
    expect(addDays('2026-03-01', -1)).toBe('2026-02-28');
    expect(addDays('2024-03-01', -1)).toBe('2024-02-29');
  });
});

describe('daysBetween', () => {
  it('counts whole days in either direction', () => {
    expect(daysBetween('2026-01-01', '2026-01-31')).toBe(30);
    expect(daysBetween('2026-01-31', '2026-01-01')).toBe(-30);
  });
});

describe('getDateRange', () => {
  it('lists every day in the range, inclusive', () => {
    expect(getDateRange('2026-02-27', '2026-03-02')).toEqual([
      '2026-02-27',
      '2026-02-28',
      '2026-03-01',
      '2026-03-02',
    ]);
  });

  it('returns an empty list for a reversed range', () => {
    expect(getDateRange('2026-03-02', '2026-03-01')).toEqual([]);
  });
});

describe('isWeekend', () => {
  it('detects Saturdays and Sundays', () => {
    expect(isWeekend('2026-12-12')).toBe(true);
    expect(isWeekend('2026-12-13')).toBe(true);
    expect(isWeekend('2026-12-14')).toBe(false);
  });
});
