export default function StatCard({ label, value, detail, symbol, tone = 'green' }) {
  return (
    <article className="stat-card">
      <div className={`stat-symbol ${tone}`} aria-hidden="true">{symbol}</div>
      <p className="stat-label">{label}</p>
      <div className="stat-bottom"><strong>{value}</strong><span>{detail}</span></div>
    </article>
  )
}
