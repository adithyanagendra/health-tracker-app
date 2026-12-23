import { LuCheck } from 'react-icons/lu';
import { METRIC_ICONS } from '../../constants/icons';
import { METRICS } from '../../constants/metrics';
import { formatNumber } from '../../utils/format';
import ProgressBar from '../ui/ProgressBar';
import StatCard from './StatCard';

export default function GoalCard({ metric, value, goal }) {
  const { label, unit, decimals } = METRICS[metric];
  const hasValue = Number.isFinite(value);
  const percent = hasValue && goal > 0 ? Math.round((value / goal) * 100) : 0;
  const goalMet = percent >= 100;

  const badge = goalMet && (
    <span className="badge badge-success">
      <LuCheck aria-hidden="true" />
      Goal met
    </span>
  );

  return (
    <StatCard icon={METRIC_ICONS[metric]} title={label} accent={metric} badge={badge}>
      <p className="stat-value">
        {formatNumber(value, decimals)}{' '}
        <span className="stat-unit">
          / {formatNumber(goal, decimals)} {unit}
        </span>
      </p>
      <ProgressBar value={hasValue ? value : 0} max={goal} label={`${label} goal progress`} />
      <p className="stat-caption">
        {hasValue ? `${percent}% of daily goal` : 'Not logged yet today'}
      </p>
    </StatCard>
  );
}
