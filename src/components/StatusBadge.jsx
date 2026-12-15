import { getStatus } from '../data/status.js';

export default function StatusBadge({ status }) {
  const item = getStatus(status);

  return (
    <span className={`status-badge status-badge--${item.id}`}>
      <span className="status-badge__dot" aria-hidden="true" />
      {item.label}
    </span>
  );
}
