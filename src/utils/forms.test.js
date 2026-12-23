import { describe, expect, it } from 'vitest';
import { createEntryValues, entryToValues, parseNumberFields, valuesToEntry } from './forms';

describe('entry form conversion', () => {
  it('creates blank values for a date', () => {
    expect(createEntryValues('2026-03-10')).toEqual({
      date: '2026-03-10',
      weight: '',
      steps: '',
      sleep: '',
      water: '',
      heartRate: '',
      systolic: '',
      diastolic: '',
      mood: '',
      notes: '',
    });
  });

  it('converts form values into a stored entry', () => {
    const values = {
      ...createEntryValues('2026-03-10'),
      weight: '72.5',
      steps: ' 9500 ',
      mood: '4',
      notes: '  Evening walk  ',
    };

    expect(valuesToEntry(values)).toEqual({
      date: '2026-03-10',
      weight: 72.5,
      steps: 9500,
      sleep: null,
      water: null,
      heartRate: null,
      systolic: null,
      diastolic: null,
      mood: 4,
      notes: 'Evening walk',
    });
  });

  it('round-trips a stored entry through the form', () => {
    const entry = {
      date: '2026-03-10',
      weight: 72.5,
      steps: 9500,
      sleep: 7.2,
      water: null,
      heartRate: 61,
      systolic: 117,
      diastolic: 75,
      mood: 5,
      notes: 'Rest day',
    };

    expect(entryToValues(entry).water).toBe('');
    expect(valuesToEntry(entryToValues(entry))).toEqual(entry);
  });
});

describe('parseNumberFields', () => {
  it('converts only the listed fields', () => {
    expect(parseNumberFields({ name: 'Sam', age: '28', height: '' }, ['age', 'height'])).toEqual({
      name: 'Sam',
      age: 28,
      height: null,
    });
  });
});
