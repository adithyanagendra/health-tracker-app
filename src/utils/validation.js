import { MEASUREMENT_KEYS, METRICS, NOTES_MAX_LENGTH } from '../constants/metrics';
import { GOAL_FIELDS, NAME_MAX_LENGTH, PROFILE_FIELDS } from '../constants/profile';
import { isValidDateKey, todayKey } from './dates';
import { formatNumber } from './format';

export function isBlank(value) {
  return value === null || value === undefined || String(value).trim() === '';
}

export function validateNumber(rawValue, { label, unit, min, max, decimals, required = false }) {
  if (isBlank(rawValue)) return required ? `${label} is required.` : null;

  const value = Number(rawValue);
  if (!Number.isFinite(value)) return `${label} must be a number.`;
  if (decimals === 0 && !Number.isInteger(value)) return `${label} must be a whole number.`;
  if (value < min || value > max) {
    return `${label} must be between ${formatNumber(min, 1)} and ${formatNumber(max, 1)} ${unit}.`;
  }
  return null;
}

function validateFields(values, fields) {
  const errors = {};
  Object.entries(fields).forEach(([key, field]) => {
    const error = validateNumber(values[key], field);
    if (error) errors[key] = error;
  });
  return errors;
}

function validateDate(date, today) {
  if (isBlank(date)) return 'Date is required.';
  if (!isValidDateKey(date)) return 'Enter a valid date.';
  if (date > today) return 'Date cannot be in the future.';
  return null;
}

export function validateEntry(values, today = todayKey()) {
  const errors = {};
  const dateError = validateDate(values.date, today);
  if (dateError) errors.date = dateError;

  Object.assign(errors, validateFields(values, METRICS));

  const hasSystolic = !isBlank(values.systolic);
  const hasDiastolic = !isBlank(values.diastolic);
  if (!errors.systolic && !errors.diastolic) {
    if (hasSystolic && !hasDiastolic) {
      errors.diastolic = 'Enter the diastolic value as well.';
    } else if (!hasSystolic && hasDiastolic) {
      errors.systolic = 'Enter the systolic value as well.';
    } else if (hasSystolic && Number(values.systolic) <= Number(values.diastolic)) {
      errors.systolic = 'Systolic must be higher than diastolic.';
    }
  }

  if (String(values.notes ?? '').length > NOTES_MAX_LENGTH) {
    errors.notes = `Notes must be ${NOTES_MAX_LENGTH} characters or fewer.`;
  }

  const hasMeasurement = MEASUREMENT_KEYS.some((key) => !isBlank(values[key]));
  if (!hasMeasurement && isBlank(values.mood)) {
    errors.form = 'Add at least one measurement or your mood.';
  }

  return errors;
}

export function validateProfile(values) {
  const errors = {};
  if (values.name.trim().length > NAME_MAX_LENGTH) {
    errors.name = `Name must be ${NAME_MAX_LENGTH} characters or fewer.`;
  }
  return { ...errors, ...validateFields(values, PROFILE_FIELDS) };
}

export function validateGoals(values) {
  return validateFields(values, GOAL_FIELDS);
}
