import { describe, expect, it } from 'vitest';
import { average, averageOf, comparePeriods, getChangeTone, percentChange } from './stats';

describe('average', () => {
  it('ignores missing values', () => {
    expect(average([1, null, 3, undefined])).toBe(2);
  });

  it('returns null when there is nothing to average', () => {
    expect(average([])).toBeNull();
    expect(average([null, undefined])).toBeNull();
  });
});

describe('averageOf', () => {
  it('averages a metric across entries', () => {
    const entries = [{ sleep: 7 }, { sleep: 8.5 }, { sleep: null }];
    expect(averageOf(entries, 'sleep')).toBe(7.75);
  });
});

describe('percentChange', () => {
  it('returns the relative change as a percentage', () => {
    expect(percentChange(110, 100)).toBeCloseTo(10);
    expect(percentChange(75, 100)).toBeCloseTo(-25);
  });

  it('returns null without a usable baseline', () => {
    expect(percentChange(5, 0)).toBeNull();
    expect(percentChange(5, null)).toBeNull();
    expect(percentChange(null, 5)).toBeNull();
  });
});

describe('comparePeriods', () => {
  const entries = [
    { date: '2026-02-28', steps: 100000, weight: 90 },
    { date: '2026-03-02', steps: 6000, weight: null },
    { date: '2026-03-05', steps: 8000, weight: null },
    { date: '2026-03-09', steps: 9000, weight: 70 },
    { date: '2026-03-13', steps: 12000, weight: null },
  ];

  it('compares the current period with the one before it', () => {
    const result = comparePeriods(entries, ['steps', 'weight'], 7, '2026-03-14');

    expect(result.steps.current).toBe(10500);
    expect(result.steps.previous).toBe(7000);
    expect(result.steps.change).toBeCloseTo(50);
    expect(result.weight).toEqual({ current: 70, previous: null, change: null });
  });
});

describe('getChangeTone', () => {
  it('treats more activity as an improvement', () => {
    expect(getChangeTone('steps', 12)).toBe('positive');
    expect(getChangeTone('water', -8)).toBe('negative');
  });

  it('treats a lower resting heart rate as an improvement', () => {
    expect(getChangeTone('heartRate', -4)).toBe('positive');
    expect(getChangeTone('heartRate', 4)).toBe('negative');
  });

  it('judges weight changes against the target weight', () => {
    expect(getChangeTone('weight', -2, { current: 78, targetWeight: 72 })).toBe('positive');
    expect(getChangeTone('weight', 2, { current: 78, targetWeight: 72 })).toBe('negative');
    expect(getChangeTone('weight', 2, { current: 55, targetWeight: 60 })).toBe('positive');
    expect(getChangeTone('weight', -2, { current: 78 })).toBe('neutral');
  });

  it('stays neutral for tiny or unknown changes', () => {
    expect(getChangeTone('steps', 0.2)).toBe('neutral');
    expect(getChangeTone('steps', null)).toBe('neutral');
    expect(getChangeTone('systolic', 10)).toBe('neutral');
  });
});
