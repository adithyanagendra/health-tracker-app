import { describe, expect, it } from 'vitest';
import { entriesToCsv, escapeCsvValue } from './csv';

describe('escapeCsvValue', () => {
  it('leaves simple values untouched', () => {
    expect(escapeCsvValue(72.5)).toBe('72.5');
    expect(escapeCsvValue('Rest day')).toBe('Rest day');
  });

  it('returns an empty field for missing values', () => {
    expect(escapeCsvValue(null)).toBe('');
    expect(escapeCsvValue(undefined)).toBe('');
  });

  it('quotes values containing commas, quotes or line breaks', () => {
    expect(escapeCsvValue('Run, then yoga')).toBe('"Run, then yoga"');
    expect(escapeCsvValue('Felt "great"')).toBe('"Felt ""great"""');
    expect(escapeCsvValue('Line one\nLine two')).toBe('"Line one\nLine two"');
  });

  it('neutralises text that a spreadsheet would treat as a formula', () => {
    expect(escapeCsvValue('=SUM(A1:A3)')).toBe("'=SUM(A1:A3)");
    expect(escapeCsvValue('+44 call')).toBe("'+44 call");
  });
});

describe('entriesToCsv', () => {
  it('writes a header row followed by one row per entry', () => {
    const csv = entriesToCsv([
      {
        date: '2026-03-10',
        weight: 72.4,
        steps: 9500,
        sleep: 7.5,
        water: 2.1,
        heartRate: 64,
        systolic: 118,
        diastolic: 76,
        mood: 4,
        notes: 'Walk, then stretching',
      },
      {
        date: '2026-03-11',
        weight: null,
        steps: 4200,
        sleep: null,
        water: null,
        heartRate: null,
        systolic: null,
        diastolic: null,
        mood: null,
        notes: '',
      },
    ]);

    expect(csv.split('\r\n')).toEqual([
      'Date,Weight (kg),Steps,Sleep (h),Water (L),Resting heart rate (bpm),Systolic (mmHg),Diastolic (mmHg),Mood (1-5),Notes',
      '2026-03-10,72.4,9500,7.5,2.1,64,118,76,4,"Walk, then stretching"',
      '2026-03-11,,4200,,,,,,,',
    ]);
  });

  it('returns only the header when there are no entries', () => {
    expect(entriesToCsv([]).split('\r\n')).toHaveLength(1);
  });
});
