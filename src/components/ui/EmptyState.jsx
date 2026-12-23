export default function EmptyState({ icon: Icon, title, description, children }) {
  return (
    <div className="empty-state">
      {Icon && (
        <span className="empty-state-icon">
          <Icon aria-hidden="true" />
        </span>
      )}
      <h2 className="empty-state-title">{title}</h2>
      {description && <p className="empty-state-description">{description}</p>}
      {children && <div className="empty-state-actions">{children}</div>}
    </div>
  );
}
