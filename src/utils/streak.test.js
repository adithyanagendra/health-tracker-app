import { describe, expect, it } from 'vitest';
import { calculateLongestStreak, calculateStreak } from './streak';

describe('calculateStreak', () => {
  it('counts consecutive days ending today', () => {
    expect(calculateStreak(['2026-03-08', '2026-03-09', '2026-03-10'], '2026-03-10')).toBe(3);
  });

  it('keeps the streak alive when today has not been logged yet', () => {
    expect(calculateStreak(['2026-03-08', '2026-03-09'], '2026-03-10')).toBe(2);
  });

  it('stops at the first missed day', () => {
    expect(calculateStreak(['2026-03-05', '2026-03-07', '2026-03-08'], '2026-03-08')).toBe(2);
  });

  it('is zero when the last entry is older than yesterday', () => {
    expect(calculateStreak(['2026-03-01', '2026-03-02'], '2026-03-10')).toBe(0);
    expect(calculateStreak([], '2026-03-10')).toBe(0);
  });
});

describe('calculateLongestStreak', () => {
  it('finds the longest run of consecutive days', () => {
    const dates = ['2026-03-06', '2026-03-01', '2026-03-02', '2026-03-03', '2026-03-05'];
    expect(calculateLongestStreak(dates)).toBe(3);
  });

  it('handles month boundaries and duplicate dates', () => {
    const dates = ['2026-02-27', '2026-02-28', '2026-02-28', '2026-03-01'];
    expect(calculateLongestStreak(dates)).toBe(3);
  });

  it('is zero without entries', () => {
    expect(calculateLongestStreak([])).toBe(0);
  });
});
