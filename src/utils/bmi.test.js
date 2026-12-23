import { describe, expect, it } from 'vitest';
import { calculateBmi, getBmiCategory } from './bmi';

describe('calculateBmi', () => {
  it('calculates BMI from kilograms and centimetres, rounded to one decimal', () => {
    expect(calculateBmi(70, 175)).toBe(22.9);
    expect(calculateBmi(95, 180)).toBe(29.3);
  });

  it('returns null when weight or height is missing or invalid', () => {
    expect(calculateBmi(null, 175)).toBeNull();
    expect(calculateBmi(70, undefined)).toBeNull();
    expect(calculateBmi(70, 0)).toBeNull();
    expect(calculateBmi(-70, 175)).toBeNull();
  });
});

describe('getBmiCategory', () => {
  it.each([
    [16.2, 'Underweight'],
    [18.4, 'Underweight'],
    [18.5, 'Normal'],
    [24.9, 'Normal'],
    [25, 'Overweight'],
    [29.9, 'Overweight'],
    [30, 'Obese'],
    [41.3, 'Obese'],
  ])('classifies a BMI of %s as %s', (bmi, label) => {
    expect(getBmiCategory(bmi).label).toBe(label);
  });

  it('returns null without a BMI', () => {
    expect(getBmiCategory(null)).toBeNull();
  });
});
