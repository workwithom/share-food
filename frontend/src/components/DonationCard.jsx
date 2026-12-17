import StatusBadge from './StatusBadge.jsx'

export default function DonationCard({ donation, onRequest, requesting = false }) {
  const expiry = donation.expiryDateTime || donation.expiryDate || donation.expiry || ''
  const date = expiry ? new Date(expiry) : null
  const hours = date && !Number.isNaN(date.valueOf()) ? Math.max(0, Math.ceil((date - Date.now()) / 3600000)) : null
  const urgent = hours !== null && hours <= 12
  return <article className="donation-card">
    <div className={`food-illustration ${String(donation.foodType || '').toLowerCase().replace(/\s/g, '-')}`} aria-hidden="true"><span className="food-initial">{(donation.foodName || donation.name || 'F').slice(0, 1).toUpperCase()}</span><span className="food-tag">{donation.foodType || 'Fresh food'}</span></div>
    <div className="donation-card-body"><div className="donation-title-row"><div><h3>{donation.foodName || donation.name || 'Food donation'}</h3><span className="donor-by">{donation.donorName ? `by ${donation.donorName}` : 'Community donor'}</span></div><StatusBadge status={donation.status || 'Available'} /></div>
      <div className="food-meta"><span><b aria-hidden="true">◉</b>{donation.quantity ?? '—'} kg</span><span><b aria-hidden="true">⌖</b>{donation.pickupLocation || donation.location || 'Location not listed'}</span></div>
      <div className={`expiry-line ${urgent ? 'urgent' : ''}`}><span aria-hidden="true">◷</span>{date && !Number.isNaN(date.valueOf()) ? `Expires ${date.toLocaleString([], { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' })}${urgent ? ' · time sensitive' : ''}` : 'Expiry not listed'}</div>
      {onRequest && <button className="button button-primary request-button" disabled={requesting || (donation.status && donation.status !== 'Available')} onClick={() => onRequest(donation)}>{requesting ? 'Sending request…' : donation.status && donation.status !== 'Available' ? 'Unavailable' : 'Request collection'}<span aria-hidden="true">→</span></button>}
    </div>
  </article>
}
