export const BMI_CATEGORIES = [
  { key: 'underweight', label: 'Underweight', min: 0, max: 18.5 },
  { key: 'normal', label: 'Normal', min: 18.5, max: 25 },
  { key: 'overweight', label: 'Overweight', min: 25, max: 30 },
  { key: 'obese', label: 'Obese', min: 30, max: Infinity },
];

function isPositive(value) {
  return Number.isFinite(value) && value > 0;
}

export function calculateBmi(weightKg, heightCm) {
  if (!isPositive(weightKg) || !isPositive(heightCm)) return null;
  const heightM = heightCm / 100;
  return Math.round((weightKg / heightM ** 2) * 10) / 10;
}

export function getBmiCategory(bmi) {
  if (!Number.isFinite(bmi)) return null;
  return BMI_CATEGORIES.find((category) => bmi < category.max);
}
