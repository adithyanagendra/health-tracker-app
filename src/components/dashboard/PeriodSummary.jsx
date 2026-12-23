import { useMemo } from 'react';
import { LuMinus, LuTrendingDown, LuTrendingUp } from 'react-icons/lu';
import { EMPTY_VALUE, formatMetric, formatNumber, formatPercent } from '../../utils/format';
import { comparePeriods, getChangeTone } from '../../utils/stats';

const SUMMARY_ITEMS = [
  { key: 'weight', label: 'Weight' },
  { key: 'steps', label: 'Steps' },
  { key: 'sleep', label: 'Sleep' },
  { key: 'water', label: 'Water' },
  { key: 'heartRate', label: 'Resting heart rate' },
  { key: 'mood', label: 'Mood' },
];

const SUMMARY_KEYS = SUMMARY_ITEMS.map((item) => item.key);

function formatAverage(key, value) {
  if (key !== 'mood') return formatMetric(key, value);
  return Number.isFinite(value) ? `${formatNumber(value, 1)} / 5` : EMPTY_VALUE;
}

function ChangeIndicator({ change, tone, days }) {
  if (!Number.isFinite(change)) {
    return <p className="summary-change">No data for the previous {days} days</p>;
  }

  if (Math.abs(change) < 0.05) {
    return (
      <p className="summary-change">
        <LuMinus aria-hidden="true" />
        No change vs previous {days} days
      </p>
    );
  }

  const isUp = change > 0;
  const Icon = isUp ? LuTrendingUp : LuTrendingDown;

  return (
    <p className={`summary-change summary-change-${tone}`}>
      <Icon aria-hidden="true" />
      <span className="visually-hidden">{isUp ? 'Up by' : 'Down by'} </span>
      {formatPercent(change)} vs previous {days} days
    </p>
  );
}

export default function PeriodSummary({ entries, targetWeight, days, endDate }) {
  const summary = useMemo(
    () => comparePeriods(entries, SUMMARY_KEYS, days, endDate),
    [entries, days, endDate],
  );

  return (
    <div className="summary-grid">
      {SUMMARY_ITEMS.map(({ key, label }) => {
        const { current, change } = summary[key];
        const tone = getChangeTone(key, change, { current, targetWeight });

        return (
          <div key={key} className="summary-tile">
            <p className="summary-label">{label}</p>
            <p className="summary-value">{formatAverage(key, current)}</p>
            <ChangeIndicator change={change} tone={tone} days={days} />
          </div>
        );
      })}
    </div>
  );
}
