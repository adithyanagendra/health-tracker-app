import GoalCard from './GoalCard';

const GOAL_METRICS = ['steps', 'water', 'sleep'];

export default function TodaySummary({ entry, goals }) {
  return (
    <section className="section" aria-labelledby="today-heading">
      <h2 id="today-heading" className="section-title">
        Today
      </h2>
      <div className="card-grid card-grid-3">
        {GOAL_METRICS.map((metric) => (
          <GoalCard key={metric} metric={metric} value={entry?.[metric]} goal={goals[metric]} />
        ))}
      </div>
    </section>
  );
}
