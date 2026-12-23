import { LuFlame } from 'react-icons/lu';
import { formatCount } from '../../utils/format';
import { calculateLongestStreak, calculateStreak } from '../../utils/streak';
import StatCard from './StatCard';

function getStreakMessage(streak, loggedToday) {
  if (loggedToday) return 'Today is logged. Nice work!';
  if (streak > 0) return 'Log today to keep your streak going.';
  return 'Log today to start a new streak.';
}

export default function StreakCard({ entries, today }) {
  const dates = entries.map((entry) => entry.date);
  const streak = calculateStreak(dates, today);
  const longest = calculateLongestStreak(dates);

  return (
    <StatCard icon={LuFlame} title="Logging streak" accent="streak">
      <p className="stat-value">
        {streak} <span className="stat-unit">{streak === 1 ? 'day' : 'days'}</span>
      </p>
      <p className="stat-caption">{getStreakMessage(streak, dates.includes(today))}</p>
      <p className="stat-meta">Longest streak: {formatCount(longest, 'day', 'days')}</p>
    </StatCard>
  );
}
