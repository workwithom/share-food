import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import StatusBadge from '../components/StatusBadge.jsx'
import Loading from '../components/Loading.jsx'
import { getDonations, getErrorMessage } from '../services/api.js'

export default function MyDonations() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  useEffect(() => {
    let active = true
    getDonations().then(({ data }) => {
      const rows = Array.isArray(data) ? data : data?.content || data?.donations || []
      if (active) setItems(rows)
    }).catch((requestError) => { if (active) setError(getErrorMessage(requestError)) }).finally(() => { if (active) setLoading(false) })
    return () => { active = false }
  }, [])
  return <section className="page-section"><div className="page-heading heading-with-action"><div><span className="eyebrow">YOUR SHARED FOOD</span><h1>My <em>donations.</em></h1><p>Keep track of food you&apos;ve shared with the community.</p></div><Link to="/post" className="button button-primary">＋ Post donation</Link></div>{loading ? <Loading label="Loading your donations…" /> : error ? <div className="notice notice-error" role="alert">Could not load your donations: {error}</div> : items.length ? <div className="table-wrap donation-table-wrap"><table><thead><tr><th>FOOD NAME</th><th>QUANTITY</th><th>EXPIRY TIME</th><th>PICKUP LOCATION</th><th>STATUS</th><th>ACTIONS</th></tr></thead><tbody>{items.map((item, index) => { const expiry = item.expiryDateTime || item.expiryDate || item.expiry; const date = expiry ? new Date(expiry) : null; return <tr key={item.id ?? index}><td><strong>{item.foodName || item.name || 'Food donation'}</strong><small className="table-subline">{item.foodType || 'Food'}</small></td><td>{item.quantity ?? '—'} kg</td><td>{date && !Number.isNaN(date.valueOf()) ? date.toLocaleString([], { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }) : '—'}</td><td>{item.pickupLocation || item.location || '—'}</td><td><StatusBadge status={item.status || 'Available'} /></td><td><button className="table-action" aria-label={`More actions for ${item.foodName || item.name || 'donation'}`}>•••</button></td></tr> })}</tbody></table></div> : <div className="empty-state"><span className="empty-mark" aria-hidden="true">✳</span><h2>Your first donation starts here</h2><p>Post a food donation and help a neighbor find their next meal.</p><Link to="/post" className="button button-primary">Post a donation <span aria-hidden="true">→</span></Link></div>}</section>
}
