import { useState } from 'react'
import StatCard from '../components/StatCard.jsx'
import DonationCard from '../components/DonationCard.jsx'

const sampleFood = [
  { id: 'mock-1', foodName: 'Market garden vegetables', foodType: 'Produce', quantity: 24, pickupLocation: 'Riverside Market, North District', expiryDateTime: '2026-12-20T18:30:00', donorName: 'Riverside Grocers' },
  { id: 'mock-2', foodName: 'Fresh sourdough loaves', foodType: 'Bakery', quantity: 12, pickupLocation: 'Oak Street Bakery, Central', expiryDateTime: '2026-12-19T16:00:00', donorName: 'Oak Street Bakery' },
]

export default function NgoDashboard() {
  const [requestNotice, setRequestNotice] = useState('')
  function requestCollection() { setRequestNotice('Collection requests are not connected yet; this backend does not currently provide a request endpoint.') }
  return <section className="page-section"><div className="page-heading heading-with-action"><div><span className="eyebrow">COMMUNITY PARTNER</span><h1>Good things are <em>growing.</em></h1><p>Find fresh food nearby and bring it to the people who need it.</p></div><a href="/browse" className="button button-secondary">Browse all food <span aria-hidden="true">→</span></a></div>
    <div className="stats-grid"><StatCard label="Available donations" value="12" detail="near your location" symbol="✳" /><StatCard label="Requested donations" value="4" detail="your open requests" symbol="↗" tone="mint" /><StatCard label="Accepted requests" value="3" detail="ready for pickup" symbol="⌂" tone="sand" /><StatCard label="Food collected" value="92 kg" detail="this month" symbol="◷" tone="blue" /></div>
    <div className="dashboard-section"><div className="section-heading"><div><span className="eyebrow">FRESHLY SHARED</span><h2>Recently available</h2></div><a href="/browse" className="text-link">Explore all food <span aria-hidden="true">→</span></a></div>{requestNotice && <div className="notice notice-info" role="status">{requestNotice}</div>}<div className="donation-grid">{sampleFood.map((item) => <DonationCard key={item.id} donation={{ ...item, status: 'Available' }} onRequest={requestCollection} />)}</div><p className="sample-caption"><span aria-hidden="true">i</span> Sample preview data. Browse Donations loads live listings from the backend API.</p></div>
  </section>
}
