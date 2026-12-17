const styles = {
  Available: 'status-available', Requested: 'status-requested', Accepted: 'status-accepted',
  Collected: 'status-collected', Expired: 'status-expired',
}

export default function StatusBadge({ status }) {
  return <span className={`status-badge ${styles[status] || 'status-requested'}`}><span aria-hidden="true" className="status-dot" />{status}</span>
}
