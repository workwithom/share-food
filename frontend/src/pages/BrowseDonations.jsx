import { useEffect, useMemo, useState } from 'react'
import DonationCard from '../components/DonationCard.jsx'
import Loading from '../components/Loading.jsx'
import { getAvailableDonations, getDonations, getErrorMessage } from '../services/api.js'

export default function BrowseDonations() {
  const [donations, setDonations] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [query, setQuery] = useState('')
  const [type, setType] = useState('All types')
  const [location, setLocation] = useState('')
  const [requestNotice, setRequestNotice] = useState('')

  useEffect(() => {
    let active = true
    async function load() {
      try {
        let response
        try { response = await getAvailableDonations() } catch { response = await getDonations() }
        const data = Array.isArray(response.data) ? response.data : response.data?.content || response.data?.donations || []
        if (active) setDonations(data)
      } catch (requestError) { if (active) setError(getErrorMessage(requestError)) }
      finally { if (active) setLoading(false) }
    }
    load()
    return () => { active = false }
  }, [])

  const types = useMemo(() => ['All types', ...new Set(donations.map((item) => item.foodType).filter(Boolean))], [donations])
  const filtered = donations.filter((item) => {
    const name = item.foodName || item.name || ''
    const place = item.pickupLocation || item.location || ''
    return `${name} ${item.foodType || ''} ${place}`.toLowerCase().includes(query.toLowerCase()) && (type === 'All types' || item.foodType === type) && place.toLowerCase().includes(location.toLowerCase())
  })

  return <section className="page-section"><div className="page-heading"><div><span className="eyebrow">FOOD NEAR YOU</span><h1>Find something <em>good.</em></h1><p>Fresh food, shared with care. Let&apos;s get it to the right table.</p></div></div><div className="browse-tools"><label className="search-box"><span aria-hidden="true">⌕</span><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search food or location" aria-label="Search food or location" /></label><select value={type} onChange={(e) => setType(e.target.value)} aria-label="Filter by food type">{types.map((item) => <option key={item}>{item}</option>)}</select><label className="location-filter"><span aria-hidden="true">⌖</span><input value={location} onChange={(e) => setLocation(e.target.value)} placeholder="Filter by location" aria-label="Filter by location" /></label></div><div className="browse-result-row"><span>{loading ? 'Finding donations…' : `${filtered.length} ${filtered.length === 1 ? 'donation' : 'donations'} available`}</span><span className="fresh-note"><i /> Updated from live listings</span></div>
    {requestNotice && <div className="notice notice-info" role="status">{requestNotice}</div>}{loading ? <Loading label="Loading available food…" /> : error ? <div className="notice notice-error" role="alert">Could not load donations: {error}</div> : filtered.length ? <div className="donation-grid">{filtered.map((item, index) => <DonationCard key={item.id ?? index} donation={item} onRequest={() => setRequestNotice('Collection requests are not connected yet; this backend does not currently provide a request endpoint.')} />)}</div> : <div className="empty-state"><span className="empty-mark" aria-hidden="true">✳</span><h2>{donations.length ? 'No matches this time' : 'No food listed yet'}</h2><p>{donations.length ? 'Try a different search or clear your filters.' : 'New donations from local food partners will appear here.'}</p></div>}
  </section>
}
