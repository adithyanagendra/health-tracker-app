const PLACEHOLDER_COUNT = 6;

export default function ChartsSkeleton() {
  return (
    <div className="chart-grid" aria-busy="true">
      <p className="visually-hidden">Loading charts</p>
      {Array.from({ length: PLACEHOLDER_COUNT }, (_, index) => (
        <div key={index} className="card chart-skeleton" />
      ))}
    </div>
  );
}
