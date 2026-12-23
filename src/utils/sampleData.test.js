import { describe, expect, it } from 'vitest';
import { addDays } from './dates';
import { entryToValues } from './forms';
import { generateSampleEntries } from './sampleData';
import { validateEntry } from './validation';

const END_DATE = '2026-03-31';

describe('generateSampleEntries', () => {
  it('creates one entry per day ending on the given date', () => {
    const entries = generateSampleEntries({ endDate: END_DATE, days: 30, random: () => 0.5 });

    expect(entries).toHaveLength(30);
    expect(entries[0].date).toBe(addDays(END_DATE, -29));
    expect(entries.at(-1).date).toBe(END_DATE);
  });

  it('is deterministic for the same random source', () => {
    const first = generateSampleEntries({ endDate: END_DATE, random: () => 0.3 });
    const second = generateSampleEntries({ endDate: END_DATE, random: () => 0.3 });
    expect(first).toEqual(second);
  });

  it('may skip older days but always fills the most recent week', () => {
    const entries = generateSampleEntries({ endDate: END_DATE, days: 90, random: () => 0 });

    expect(entries.map((entry) => entry.date)).toEqual(
      Array.from({ length: 7 }, (_, index) => addDays(END_DATE, index - 6)),
    );
  });

  it.each([0, 0.5, 0.999])('only produces valid entries (random = %s)', (value) => {
    const entries = generateSampleEntries({ endDate: END_DATE, random: () => value });

    entries.forEach((entry) => {
      expect(validateEntry(entryToValues(entry), END_DATE)).toEqual({});
    });
  });

  it('produces valid entries with real randomness', () => {
    const entries = generateSampleEntries({ endDate: END_DATE });
    const dates = entries.map((entry) => entry.date);

    expect(new Set(dates).size).toBe(dates.length);
    expect([...dates].sort()).toEqual(dates);
    entries.forEach((entry) => {
      expect(validateEntry(entryToValues(entry), END_DATE)).toEqual({});
    });
  });
});
