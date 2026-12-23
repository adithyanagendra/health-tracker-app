import { addDays, isWeekend, todayKey } from './dates';

const SAMPLE_NOTES = [
  'Morning run before work',
  'Yoga session',
  'Long day at the desk',
  'Rest day',
  'Evening walk after dinner',
  'Strength training at the gym',
  'Late dinner',
  'Felt energetic all day',
];

export const SAMPLE_HEIGHT = 175;
export const SAMPLE_TARGET_WEIGHT = 72;

function roundTo(value, decimals) {
  const factor = 10 ** decimals;
  return Math.round(value * factor) / factor;
}

export function generateSampleEntries({
  endDate = todayKey(),
  days = 90,
  random = Math.random,
} = {}) {
  const between = (min, max) => min + random() * (max - min);
  const entries = [];

  for (let offset = days - 1; offset >= 0; offset -= 1) {
    const date = addDays(endDate, -offset);
    const isRecent = offset < 7;
    if (!isRecent && random() < 0.08) continue;

    const progress = (days - offset) / days;
    const weekendBonus = isWeekend(date) ? 1 : 0;
    const hasWeight = isRecent || random() < 0.7;
    const hasBloodPressure = random() < 0.4;

    entries.push({
      date,
      weight: hasWeight ? roundTo(78.5 - progress * 3.5 + between(-0.4, 0.4), 1) : null,
      steps: Math.round(between(5000, 11000) + weekendBonus * 2000),
      sleep: roundTo(between(6, 8) + weekendBonus * 0.6, 1),
      water: roundTo(between(1.6, 3), 1),
      heartRate: Math.round(between(64, 71) - progress * 4),
      systolic: hasBloodPressure ? Math.round(between(110, 128)) : null,
      diastolic: hasBloodPressure ? Math.round(between(70, 84)) : null,
      mood: Math.round(between(2, 5.4)),
      notes: random() < 0.15 ? SAMPLE_NOTES[Math.floor(random() * SAMPLE_NOTES.length)] : '',
    });
  }

  return entries;
}

export function createSampleData() {
  return {
    entries: generateSampleEntries(),
    height: SAMPLE_HEIGHT,
    targetWeight: SAMPLE_TARGET_WEIGHT,
  };
}
