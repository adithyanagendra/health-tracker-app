import { addDays, daysBetween } from './dates';

export function calculateStreak(dates, today) {
  const logged = new Set(dates);
  let cursor = logged.has(today) ? today : addDays(today, -1);
  let streak = 0;

  while (logged.has(cursor)) {
    streak += 1;
    cursor = addDays(cursor, -1);
  }

  return streak;
}

export function calculateLongestStreak(dates) {
  const sorted = [...new Set(dates)].sort();
  let longest = 0;
  let current = 0;

  sorted.forEach((date, index) => {
    const continues = index > 0 && daysBetween(sorted[index - 1], date) === 1;
    current = continues ? current + 1 : 1;
    longest = Math.max(longest, current);
  });

  return longest;
}
