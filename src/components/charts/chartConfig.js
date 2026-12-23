import { formatShortDate } from '../../utils/format';

export const CHART_HEIGHT = 220;

export const CHART_MARGIN = { top: 16, right: 8, bottom: 0, left: 0 };

const tickStyle = { fill: 'var(--chart-text)', fontSize: 12 };

export const gridProps = {
  vertical: false,
  stroke: 'var(--chart-grid)',
};

export const xAxisProps = {
  dataKey: 'date',
  tickFormatter: formatShortDate,
  tick: tickStyle,
  tickLine: false,
  tickMargin: 8,
  minTickGap: 24,
  axisLine: { stroke: 'var(--chart-axis)' },
};

export const yAxisProps = {
  tick: tickStyle,
  tickLine: false,
  axisLine: false,
  width: 44,
};

export const referenceLineProps = {
  stroke: 'var(--chart-reference)',
  strokeWidth: 1.5,
  strokeDasharray: '6 4',
  ifOverflow: 'extendDomain',
};
