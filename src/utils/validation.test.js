import { describe, expect, it } from 'vitest';
import { METRICS } from '../constants/metrics';
import { createEntryValues } from './forms';
import { validateEntry, validateGoals, validateNumber, validateProfile } from './validation';

const TODAY = '2026-03-15';

function entryValues(overrides) {
  return { ...createEntryValues(TODAY), ...overrides };
}

describe('validateNumber', () => {
  it('allows blank optional values', () => {
    expect(validateNumber('', METRICS.weight)).toBeNull();
    expect(validateNumber('  ', METRICS.weight)).toBeNull();
  });

  it('requires values for required fields', () => {
    const field = { ...METRICS.steps, required: true };
    expect(validateNumber('', field)).toBe('Steps is required.');
  });

  it('rejects values that are not numbers', () => {
    expect(validateNumber('abc', METRICS.weight)).toBe('Weight must be a number.');
  });

  it('requires whole numbers for integer metrics', () => {
    expect(validateNumber('8000.5', METRICS.steps)).toBe('Steps must be a whole number.');
    expect(validateNumber('72.5', METRICS.weight)).toBeNull();
  });

  it('enforces the allowed range', () => {
    expect(validateNumber('19.9', METRICS.weight)).toBe('Weight must be between 20 and 300 kg.');
    expect(validateNumber('25', METRICS.sleep)).toBe('Sleep must be between 0 and 24 h.');
    expect(validateNumber('300', METRICS.weight)).toBeNull();
  });
});

describe('validateEntry', () => {
  it('accepts a complete, sensible entry', () => {
    const values = entryValues({
      weight: '72.4',
      steps: '9500',
      sleep: '7.5',
      water: '2.2',
      heartRate: '64',
      systolic: '118',
      diastolic: '76',
      mood: '4',
      notes: 'Evening walk',
    });

    expect(validateEntry(values, TODAY)).toEqual({});
  });

  it('rejects missing, invalid and future dates', () => {
    expect(validateEntry(entryValues({ date: '', steps: '100' }), TODAY).date).toBe(
      'Date is required.',
    );
    expect(validateEntry(entryValues({ date: '2026-02-30', steps: '100' }), TODAY).date).toBe(
      'Enter a valid date.',
    );
    expect(validateEntry(entryValues({ date: '2026-03-16', steps: '100' }), TODAY).date).toBe(
      'Date cannot be in the future.',
    );
  });

  it('requires at least one measurement or a mood', () => {
    expect(validateEntry(entryValues({ notes: 'Only a note' }), TODAY)).toEqual({
      form: 'Add at least one measurement or your mood.',
    });
    expect(validateEntry(entryValues({ mood: '3' }), TODAY)).toEqual({});
  });

  it('requires both blood pressure values', () => {
    expect(validateEntry(entryValues({ systolic: '120' }), TODAY)).toEqual({
      diastolic: 'Enter the diastolic value as well.',
    });
    expect(validateEntry(entryValues({ diastolic: '80' }), TODAY)).toEqual({
      systolic: 'Enter the systolic value as well.',
    });
  });

  it('requires systolic pressure to be higher than diastolic', () => {
    expect(validateEntry(entryValues({ systolic: '80', diastolic: '90' }), TODAY)).toEqual({
      systolic: 'Systolic must be higher than diastolic.',
    });
  });

  it('reports every out-of-range field', () => {
    const errors = validateEntry(entryValues({ weight: '5', water: '12', heartRate: '20' }), TODAY);
    expect(Object.keys(errors)).toEqual(['weight', 'water', 'heartRate']);
  });

  it('limits the length of notes', () => {
    const errors = validateEntry(entryValues({ steps: '100', notes: 'x'.repeat(501) }), TODAY);
    expect(errors.notes).toBe('Notes must be 500 characters or fewer.');
  });
});

describe('validateProfile', () => {
  const profile = { name: 'Sam', age: '28', height: '172', gender: '' };

  it('accepts a valid profile and blank optional fields', () => {
    expect(validateProfile(profile)).toEqual({});
    expect(validateProfile({ name: '', age: '', height: '', gender: '' })).toEqual({});
  });

  it('flags invalid values', () => {
    const values = { ...profile, name: 'x'.repeat(41), age: '28.5', height: '20' };

    expect(validateProfile(values)).toEqual({
      name: 'Name must be 40 characters or fewer.',
      age: 'Age must be a whole number.',
      height: 'Height must be between 50 and 250 cm.',
    });
  });
});

describe('validateGoals', () => {
  it('requires the daily goals but not a target weight', () => {
    const errors = validateGoals({ steps: '', water: '0.2', sleep: '8', targetWeight: '' });
    expect(errors).toEqual({
      steps: 'Daily steps is required.',
      water: 'Daily water must be between 0.5 and 10 L.',
    });
  });
});
