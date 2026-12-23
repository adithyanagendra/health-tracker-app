import { formatDate, formatNumber } from '../../utils/format';

export default function ChartTooltip({ active, payload, label, unit, decimals = 0 }) {
  if (!active || !payload?.length) return null;

  const items = payload.filter((item) => Number.isFinite(item.value));

  return (
    <div className="chart-tooltip">
      <p className="chart-tooltip-date">{formatDate(label)}</p>
      {items.length === 0 ? (
        <p className="chart-tooltip-empty">No entry</p>
      ) : (
        <ul className="chart-tooltip-list">
          {items.map((item) => (
            <li key={item.dataKey} className="chart-tooltip-item">
              <span className="chart-tooltip-swatch" style={{ background: item.color }} />
              <span className="chart-tooltip-name">{item.name}</span>
              <span className="chart-tooltip-value">
                {formatNumber(item.value, decimals)} {unit}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
