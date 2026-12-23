import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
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

const MAX_POINTS_WITH_DOTS = 14;
const DOT_RING = { stroke: 'var(--color-surface)', strokeWidth: 2 };

export default function TrendChart({
  data,
  series,
  unit,
  decimals = 0,
  referenceValue,
  title,
  description,
}) {
  const showDots = data.length <= MAX_POINTS_WITH_DOTS;

  return (
    <ResponsiveContainer width="100%" height={CHART_HEIGHT}>
      <LineChart data={data} margin={CHART_MARGIN} title={title} desc={description}>
        <CartesianGrid {...gridProps} />
        <XAxis {...xAxisProps} />
        <YAxis
          {...yAxisProps}
          domain={['auto', 'auto']}
          allowDecimals={decimals > 0}
          tickFormatter={formatCompactNumber}
        />
        <Tooltip
          content={<ChartTooltip unit={unit} decimals={decimals} />}
          cursor={{ stroke: 'var(--chart-axis)' }}
        />
        {Number.isFinite(referenceValue) && (
          <ReferenceLine y={referenceValue} {...referenceLineProps} />
        )}
        {series.map(({ key, name, color }) => (
          <Line
            key={key}
            type="monotone"
            dataKey={key}
            name={name}
            stroke={color}
            strokeWidth={2}
            connectNulls
            dot={showDots && { ...DOT_RING, r: 3.5, fill: color }}
            activeDot={{ ...DOT_RING, r: 5 }}
          />
        ))}
        {series.length > 1 && (
          <Legend
            verticalAlign="top"
            align="right"
            iconType="plainline"
            height={28}
            formatter={(value) => <span className="chart-legend-label">{value}</span>}
          />
        )}
      </LineChart>
    </ResponsiveContainer>
  );
}
