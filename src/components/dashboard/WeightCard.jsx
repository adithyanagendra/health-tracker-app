import { Link } from 'react-router-dom';
import { METRIC_ICONS } from '../../constants/icons';
import { getLatestValue } from '../../utils/entries';
import { formatDate, formatMetric, formatNumber } from '../../utils/format';
import StatCard from './StatCard';

function TargetCaption({ weight, targetWeight }) {
  if (!Number.isFinite(targetWeight)) {
    return (
      <p className="stat-caption">
        <Link to="/profile">Set a target weight</Link> to track your progress.
      </p>
    );
  }

  const difference = weight - targetWeight;
  if (Math.abs(difference) < 0.1) {
    return <p className="stat-caption">You are at your target weight.</p>;
  }

  return (
    <p className="stat-caption">
      {formatMetric('weight', Math.abs(difference))} {difference > 0 ? 'above' : 'below'} your{' '}
      {formatMetric('weight', targetWeight)} target
    </p>
  );
}

export default function WeightCard({ entries, targetWeight }) {
  const latest = getLatestValue(entries, 'weight');

  return (
    <StatCard icon={METRIC_ICONS.weight} title="Weight" accent="weight">
      {latest ? (
        <>
          <p className="stat-value">
            {formatNumber(latest.value, 1)} <span className="stat-unit">kg</span>
          </p>
          <TargetCaption weight={latest.value} targetWeight={targetWeight} />
          <p className="stat-meta">Last weighed on {formatDate(latest.date)}</p>
        </>
      ) : (
        <p className="stat-caption">
          No weigh-ins yet. <Link to="/log">Log your weight</Link> to see it here.
        </p>
      )}
    </StatCard>
  );
}
