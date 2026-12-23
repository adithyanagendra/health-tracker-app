import { LuActivity } from 'react-icons/lu';
import { getLatestValue } from '../../utils/entries';
import {
  EMPTY_VALUE,
  formatBloodPressure,
  formatMetric,
  formatShortDate,
} from '../../utils/format';
import StatCard from './StatCard';

function VitalsItem({ label, value, date }) {
  return (
    <div className="vitals-item">
      <dt>{label}</dt>
      <dd className="vitals-value">{value}</dd>
      {date && <dd className="stat-meta">{formatShortDate(date)}</dd>}
    </div>
  );
}

export default function VitalsCard({ entries }) {
  const heartRate = getLatestValue(entries, 'heartRate');
  const bloodPressure = entries.findLast(
    (entry) => Number.isFinite(entry.systolic) && Number.isFinite(entry.diastolic),
  );

  return (
    <StatCard icon={LuActivity} title="Latest vitals" accent="heartRate">
      <dl className="vitals">
        <VitalsItem
          label="Resting heart rate"
          value={heartRate ? formatMetric('heartRate', heartRate.value) : EMPTY_VALUE}
          date={heartRate?.date}
        />
        <VitalsItem
          label="Blood pressure"
          value={
            bloodPressure
              ? `${formatBloodPressure(bloodPressure.systolic, bloodPressure.diastolic)} mmHg`
              : EMPTY_VALUE
          }
          date={bloodPressure?.date}
        />
      </dl>
    </StatCard>
  );
}
