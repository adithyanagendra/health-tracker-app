export default function ChartCard({ title, caption, emptyMessage, isEmpty, children }) {
  return (
    <figure className="card chart-card">
      <figcaption className="chart-card-header">
        <h3 className="chart-card-title">{title}</h3>
        {caption && <p className="chart-card-caption">{caption}</p>}
      </figcaption>
      {isEmpty ? <p className="chart-empty">{emptyMessage}</p> : children}
    </figure>
  );
}
