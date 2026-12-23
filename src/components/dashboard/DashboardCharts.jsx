import { useMemo } from 'react';
import { getPeriodStart, toDailySeries } from '../../utils/entries';
import { formatMetric } from '../../utils/format';
import ChartCard from '../charts/ChartCard';
import GoalBarChart from '../charts/GoalBarChart';
import TrendChart from '../charts/TrendChart';

export default function DashboardCharts({ entries, goals, days, endDate }) {
  const data = useMemo(
    () => toDailySeries(entries, getPeriodStart(endDate, days), endDate),
    [entries, days, endDate],
  );

  const period = `the last ${days} days`;
  const isMissing = (key) => !data.some((point) => Number.isFinite(point[key]));
  const emptyMessage = (label) => `No ${label} logged in ${period}.`;
  const hasTargetWeight = Number.isFinite(goals.targetWeight);
  const targetLabel = hasTargetWeight ? formatMetric('weight', goals.targetWeight) : null;
  const weightDescription = hasTargetWeight
    ? `Line chart of body weight in kilograms with a target line at ${targetLabel}.`
    : 'Line chart of body weight in kilograms.';

  return (
    <div className="chart-grid">
      <ChartCard
        title="Weight"
        caption={hasTargetWeight ? `Dashed line marks your ${targetLabel} target` : 'Kilograms'}
        isEmpty={isMissing('weight')}
        emptyMessage={emptyMessage('weight')}
      >
        <TrendChart
          data={data}
          series={[{ key: 'weight', name: 'Weight', color: 'var(--color-weight)' }]}
          unit="kg"
          decimals={1}
          referenceValue={hasTargetWeight ? goals.targetWeight : null}
          title={`Weight over ${period}`}
          description={weightDescription}
        />
      </ChartCard>

      <ChartCard
        title="Steps"
        caption={`Daily goal: ${formatMetric('steps', goals.steps)}`}
        isEmpty={isMissing('steps')}
        emptyMessage={emptyMessage('steps')}
      >
        <GoalBarChart
          data={data}
          dataKey="steps"
          name="Steps"
          color="var(--color-steps)"
          unit="steps"
          goal={goals.steps}
          title={`Steps over ${period}`}
          description="Bar chart of daily steps with a dashed line at the daily goal."
        />
      </ChartCard>

      <ChartCard
        title="Sleep"
        caption={`Nightly goal: ${formatMetric('sleep', goals.sleep)}`}
        isEmpty={isMissing('sleep')}
        emptyMessage={emptyMessage('sleep')}
      >
        <GoalBarChart
          data={data}
          dataKey="sleep"
          name="Sleep"
          color="var(--color-sleep)"
          unit="h"
          decimals={1}
          goal={goals.sleep}
          title={`Sleep over ${period}`}
          description="Bar chart of hours slept with a dashed line at the nightly goal."
        />
      </ChartCard>

      <ChartCard
        title="Water"
        caption={`Daily goal: ${formatMetric('water', goals.water)}`}
        isEmpty={isMissing('water')}
        emptyMessage={emptyMessage('water intake')}
      >
        <GoalBarChart
          data={data}
          dataKey="water"
          name="Water"
          color="var(--color-water)"
          unit="L"
          decimals={1}
          goal={goals.water}
          title={`Water intake over ${period}`}
          description="Bar chart of litres of water per day with a dashed line at the daily goal."
        />
      </ChartCard>

      <ChartCard
        title="Resting heart rate"
        caption="Beats per minute"
        isEmpty={isMissing('heartRate')}
        emptyMessage={emptyMessage('heart rate readings')}
      >
        <TrendChart
          data={data}
          series={[{ key: 'heartRate', name: 'Resting heart rate', color: 'var(--color-heart)' }]}
          unit="bpm"
          title={`Resting heart rate over ${period}`}
          description="Line chart of resting heart rate in beats per minute."
        />
      </ChartCard>

      <ChartCard
        title="Blood pressure"
        caption="Systolic and diastolic, mmHg"
        isEmpty={isMissing('systolic')}
        emptyMessage={emptyMessage('blood pressure readings')}
      >
        <TrendChart
          data={data}
          series={[
            { key: 'systolic', name: 'Systolic', color: 'var(--color-systolic)' },
            { key: 'diastolic', name: 'Diastolic', color: 'var(--color-diastolic)' },
          ]}
          unit="mmHg"
          title={`Blood pressure over ${period}`}
          description="Line chart of systolic and diastolic blood pressure in mmHg."
        />
      </ChartCard>
    </div>
  );
}
