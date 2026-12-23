export const PROFILE_FIELDS = {
  age: { label: 'Age', unit: 'years', min: 1, max: 120, decimals: 0 },
  height: { label: 'Height', unit: 'cm', min: 50, max: 250, decimals: 1 },
};

export const GOAL_FIELDS = {
  steps: {
    label: 'Daily steps',
    unit: 'steps',
    min: 1000,
    max: 50000,
    decimals: 0,
    required: true,
  },
  water: { label: 'Daily water', unit: 'L', min: 0.5, max: 10, decimals: 1, required: true },
  sleep: { label: 'Nightly sleep', unit: 'h', min: 4, max: 12, decimals: 1, required: true },
  targetWeight: { label: 'Target weight', unit: 'kg', min: 20, max: 300, decimals: 1 },
};

export const NAME_MAX_LENGTH = 40;

export const GENDER_OPTIONS = [
  { value: '', label: 'Prefer not to say' },
  { value: 'female', label: 'Female' },
  { value: 'male', label: 'Male' },
  { value: 'other', label: 'Other' },
];
