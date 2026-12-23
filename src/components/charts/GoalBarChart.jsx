import {
  Bar,
  BarChart,
  CartesianGrid,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { formatCompactNumber } from '../../utils/format';
import ChartTooltip from './ChartTooltip';
import {
  CHART_HEIGHT,
  CHART_MARGIN,
  gridProps,
  referenceLineProps,
  xAxisProps,
  yAxisProps,
} from './chartConfig';

export default function GoalBarChart({
  data,
  dataKey,
  name,
  color,
  unit,
  decimals = 0,
  goal,
  title,
  description,
}) {
  return (
    <ResponsiveContainer width="100%" height={CHART_HEIGHT}>
      <BarChart
        data={data}
        margin={CHART_MARGIN}
        barCategoryGap={2}
        title={title}
        desc={description}
      >
        <CartesianGrid {...gridProps} />
        <XAxis {...xAxisProps} />
        <YAxis {...yAxisProps} allowDecimals={decimals > 0} tickFormatter={formatCompactNumber} />
        <Tooltip
          content={<ChartTooltip unit={unit} decimals={decimals} />}
          cursor={{ fill: 'var(--chart-cursor)' }}
        />
        <Bar dataKey={dataKey} name={name} fill={color} radius={[4, 4, 0, 0]} maxBarSize={24} />
        {Number.isFinite(goal) && <ReferenceLine y={goal} {...referenceLineProps} />}
      </BarChart>
    </ResponsiveContainer>
  );
}
