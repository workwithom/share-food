import { Link } from 'react-router-dom'
import StatCard from '../components/StatCard.jsx'
import StatusBadge from '../components/StatusBadge.jsx'

const sampleDonations = [
  { id: 'SF-1042', name: 'Seasonal vegetables', quantity: '18 kg', place: 'Greenway Community Kitchen', status: 'Available', date: 'Today, 10:42 am' },
  { id: 'SF-1038', name: 'Fresh bakery assortment', quantity: '8 kg', place: 'Northside Food Hub', status: 'Requested', date: 'Yesterday, 4:18 pm' },
  { id: 'SF-1031', name: 'Farm eggs & dairy', quantity: '12 kg', place: 'Hope Street Pantry', status: 'Collected', date: 'Jun 12, 9:05 am' },
]

export default function DonorDashboard() {
  return <section className="page-section"><div className="page-heading heading-with-action"><div><span className="eyebrow">DONOR OVERVIEW</span><h1>Your kindness, <em>in motion.</em></h1><p>A little good goes a long way. Here&apos;s the difference you&apos;re making.</p></div><Link className="button button-primary" to="/post"><span aria-hidden="true">＋</span> Post new donation</Link></div>
    <div className="stats-grid"><StatCard label="Total donations" value="24" detail="all time" symbol="↗" /><StatCard label="Available food" value="3" detail="ready to share" symbol="✳" tone="mint" /><StatCard label="Food collected" value="186 kg" detail="kept in good hands" symbol="⌂" tone="sand" /><StatCard label="Pending requests" value="2" detail="awaiting your reply" symbol="◷" tone="blue" /></div>
    <div className="dashboard-section"><div className="section-heading"><div><span className="eyebrow">YOUR IMPACT</span><h2>Recent donations</h2></div><Link to="/donations" className="text-link">View all <span aria-hidden="true">→</span></Link></div><div className="table-wrap"><table><thead><tr><th>DONATION</th><th>QUANTITY</th><th>COLLECTED BY</th><th>STATUS</th><th>POSTED</th></tr></thead><tbody>{sampleDonations.map((item) => <tr key={item.id}><td><div className="table-food"><span className="table-food-mark" aria-hidden="true">{item.name.slice(0, 1)}</span><span><strong>{item.name}</strong><small>{item.id}</small></span></div></td><td>{item.quantity}</td><td>{item.place}</td><td><StatusBadge status={item.status} /></td><td className="muted-cell">{item.date}</td></tr>)}</tbody></table></div><p className="sample-caption"><span aria-hidden="true">i</span> Sample dashboard preview — connect your API to show live donation data.</p></div>
  </section>
}
