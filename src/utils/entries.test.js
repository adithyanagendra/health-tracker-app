import { describe, expect, it } from 'vitest';
import {
  filterByDateRange,
  findEntry,
  getLatestValue,
  sortByDate,
  sortEntries,
  toDailySeries,
} from './entries';

const entries = [
  { date: '2026-03-01', weight: 70.4, steps: 8000 },
  { date: '2026-03-02', weight: 70.1, steps: null },
  { date: '2026-03-04', weight: null, steps: 12000 },
];

describe('sortByDate', () => {
  it('sorts entries chronologically without mutating the input', () => {
    const shuffled = [entries[2], entries[0], entries[1]];
    expect(sortByDate(shuffled).map((entry) => entry.date)).toEqual([
      '2026-03-01',
      '2026-03-02',
      '2026-03-04',
    ]);
    expect(shuffled[0].date).toBe('2026-03-04');
  });
});

describe('findEntry', () => {
  it('returns the entry for a date or null', () => {
    expect(findEntry(entries, '2026-03-02')).toBe(entries[1]);
    expect(findEntry(entries, '2026-03-03')).toBeNull();
  });
});

describe('filterByDateRange', () => {
  it('includes both bounds', () => {
    const result = filterByDateRange(entries, '2026-03-02', '2026-03-04');
    expect(result.map((entry) => entry.date)).toEqual(['2026-03-02', '2026-03-04']);
  });

  it('treats a missing bound as open-ended', () => {
    expect(filterByDateRange(entries, '', '2026-03-01')).toHaveLength(1);
    expect(filterByDateRange(entries, '2026-03-02', '')).toHaveLength(2);
    expect(filterByDateRange(entries, '', '')).toHaveLength(3);
  });
});

describe('getLatestValue', () => {
  it('finds the most recent entry with a value for the metric', () => {
    expect(getLatestValue(entries, 'weight')).toEqual({ value: 70.1, date: '2026-03-02' });
    expect(getLatestValue(entries, 'sleep')).toBeNull();
  });
});

describe('toDailySeries', () => {
  it('returns one point per day and leaves gaps for missing days', () => {
    const series = toDailySeries(entries, '2026-03-02', '2026-03-04');
    expect(series).toEqual([entries[1], { date: '2026-03-03' }, entries[2]]);
  });
});

describe('sortEntries', () => {
  it('sorts by date in either direction', () => {
    const descending = sortEntries(entries, { key: 'date', direction: 'desc' });
    expect(descending.map((entry) => entry.date)).toEqual([
      '2026-03-04',
      '2026-03-02',
      '2026-03-01',
    ]);
  });

  it('sorts numeric columns and keeps missing values last', () => {
    const ascending = sortEntries(entries, { key: 'steps', direction: 'asc' });
    const descending = sortEntries(entries, { key: 'steps', direction: 'desc' });

    expect(ascending.map((entry) => entry.steps)).toEqual([8000, 12000, null]);
    expect(descending.map((entry) => entry.steps)).toEqual([12000, 8000, null]);
  });
});
