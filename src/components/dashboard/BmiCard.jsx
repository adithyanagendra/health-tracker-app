import { LuGauge } from 'react-icons/lu';
import { Link } from 'react-router-dom';
import { BMI_CATEGORIES, calculateBmi, getBmiCategory } from '../../utils/bmi';
import { getLatestValue } from '../../utils/entries';
import { formatMetric, formatNumber } from '../../utils/format';
import StatCard from './StatCard';

const SCALE_MIN = 15;
const SCALE_MAX = 40;

function getSegmentSize({ min, max }) {
  return Math.min(max, SCALE_MAX) - Math.max(min, SCALE_MIN);
}

function BmiScale({ bmi }) {
  const clamped = Math.min(Math.max(bmi, SCALE_MIN), SCALE_MAX);
  const position = ((clamped - SCALE_MIN) / (SCALE_MAX - SCALE_MIN)) * 100;

  return (
    <div className="bmi-scale" aria-hidden="true">
      {BMI_CATEGORIES.map((category) => (
        <span
          key={category.key}
          className={`bmi-segment bmi-segment-${category.key}`}
          style={{ flexGrow: getSegmentSize(category) }}
        />
      ))}
      <span className="bmi-marker" style={{ left: `${position}%` }} />
    </div>
  );
}

export default function BmiCard({ entries, height }) {
  const latestWeight = getLatestValue(entries, 'weight');
  const bmi = calculateBmi(latestWeight?.value, height);
  const category = getBmiCategory(bmi);

  if (!bmi) {
    return (
      <StatCard icon={LuGauge} title="BMI" accent="bmi">
        <p className="stat-caption">
          {Number.isFinite(height) ? (
            'Log your weight to calculate your BMI.'
          ) : (
            <>
              <Link to="/profile">Add your height</Link> to calculate your BMI.
            </>
          )}
        </p>
      </StatCard>
    );
  }

  return (
    <StatCard
      icon={LuGauge}
      title="BMI"
      accent="bmi"
      badge={<span className={`badge badge-bmi-${category.key}`}>{category.label}</span>}
    >
      <p className="stat-value">{formatNumber(bmi, 1)}</p>
      <BmiScale bmi={bmi} />
      <p className="stat-meta">
        Based on {formatMetric('weight', latestWeight.value)} at {formatNumber(height, 1)} cm
      </p>
    </StatCard>
  );
}
