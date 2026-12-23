export default function StatCard({ icon: Icon, title, accent, badge, children }) {
  return (
    <article className="card stat-card" data-accent={accent}>
      <header className="stat-card-header">
        <span className="stat-card-icon">
          <Icon aria-hidden="true" />
        </span>
        <h3 className="stat-card-title">{title}</h3>
        {badge}
      </header>
      {children}
    </article>
  );
}
