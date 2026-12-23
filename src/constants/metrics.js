export const METRICS = {
  weight: { label: 'Weight', unit: 'kg', min: 20, max: 300, decimals: 1 },
  steps: { label: 'Steps', unit: 'steps', min: 0, max: 100000, decimals: 0 },
  sleep: { label: 'Sleep', unit: 'h', min: 0, max: 24, decimals: 1 },
  water: { label: 'Water', unit: 'L', min: 0, max: 10, decimals: 1 },
  heartRate: { label: 'Resting heart rate', unit: 'bpm', min: 30, max: 220, decimals: 0 },
  systolic: { label: 'Systolic', unit: 'mmHg', min: 70, max: 250, decimals: 0 },
  diastolic: { label: 'Diastolic', unit: 'mmHg', min: 40, max: 150, decimals: 0 },
};

export const MEASUREMENT_KEYS = Object.keys(METRICS);

export const MOODS = [
  { value: 1, label: 'Awful' },
  { value: 2, label: 'Low' },
  { value: 3, label: 'Okay' },
  { value: 4, label: 'Good' },
  { value: 5, label: 'Great' },
];

export const NOTES_MAX_LENGTH = 500;

export const RANGE_OPTIONS = [7, 30, 90];
