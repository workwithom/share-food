import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { createDonation, getErrorMessage } from '../services/api.js'

const initialForm = { foodName: '', foodType: '', quantity: '', pickupLocation: '', city: '', expiryDateTime: '' }

export default function PostDonation() {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [notice, setNotice] = useState(null)
  const [saving, setSaving] = useState(false)
  const navigate = useNavigate()
  const update = (event) => setForm({ ...form, [event.target.name]: event.target.value })
  function validate() {
    const next = {}
    if (!form.foodName.trim()) next.foodName = 'Add a name for this food.'
    if (!form.foodType) next.foodType = 'Choose a food type.'
    if (!form.quantity || Number(form.quantity) <= 0) next.quantity = 'Enter a quantity greater than 0.'
    if (!form.pickupLocation.trim()) next.pickupLocation = 'Add a pickup location.'
    if (!form.city.trim()) next.city = 'Add a city.'
    if (!form.expiryDateTime) next.expiryDateTime = 'Choose an expiry date and time.'
    else if (new Date(form.expiryDateTime) <= new Date()) next.expiryDateTime = 'Expiry must be in the future.'
    setErrors(next)
    return Object.keys(next).length === 0
  }
  async function submit(event) {
    event.preventDefault()
    setNotice(null)
    if (!validate()) return
    setSaving(true)
    try {
      await createDonation({ ...form, foodName: form.foodName.trim(), quantity: Number(form.quantity), pickupLocation: form.pickupLocation.trim(), city: form.city.trim(), expiryDateTime: new Date(form.expiryDateTime).toISOString() })
      setNotice({ type: 'success', text: 'Your donation was posted successfully.' })
      setForm(initialForm)
    } catch (error) { setNotice({ type: 'error', text: `We couldn't post your donation: ${getErrorMessage(error)}` }) }
    finally { setSaving(false) }
  }
  const field = (name, label, control) => <label className={`form-field ${errors[name] ? 'has-error' : ''}`}>{label}{control}{errors[name] && <span className="field-error" role="alert">{errors[name]}</span>}</label>
  return <section className="page-section narrow-page"><div className="back-row"><Link to="/donor" className="back-link">← <span>Back to dashboard</span></Link></div><div className="page-heading"><div><span className="eyebrow">GIVE FOOD ANOTHER LIFE</span><h1>Post a <em>donation.</em></h1><p>Share a few details and help good food find a new home.</p></div></div><form className="donation-form" onSubmit={submit} noValidate><div className="form-intro"><span className="form-intro-mark" aria-hidden="true">✳</span><div><strong>Every listing matters</strong><p>Clear details help community partners plan a safe pickup.</p></div></div>{notice && <div className={`notice ${notice.type === 'success' ? 'notice-success' : 'notice-error'}`} role={notice.type === 'success' ? 'status' : 'alert'}>{notice.text}</div>}
    <div className="form-grid">{field('foodName', 'Food name', <input name="foodName" value={form.foodName} onChange={update} placeholder="e.g. Seasonal vegetables" />)}{field('foodType', 'Food type', <select name="foodType" value={form.foodType} onChange={update}><option value="">Choose a category</option>{['Produce', 'Bakery', 'Dairy', 'Prepared meals', 'Pantry', 'Other'].map((type) => <option key={type}>{type}</option>)}</select>)}{field('quantity', 'Quantity (kg)', <input name="quantity" type="number" min="0.1" step="0.1" value={form.quantity} onChange={update} placeholder="e.g. 12" />)}{field('pickupLocation', 'Pickup location', <input name="pickupLocation" value={form.pickupLocation} onChange={update} placeholder="Street address or landmark" />)}{field('city', 'City', <input name="city" value={form.city} onChange={update} placeholder="e.g. Portland" />)}{field('expiryDateTime', 'Best before', <input name="expiryDateTime" type="datetime-local" value={form.expiryDateTime} onChange={update} />)}</div><div className="form-actions"><button type="button" className="button button-quiet" onClick={() => navigate('/donor')}>Cancel</button><button type="submit" className="button button-primary" disabled={saving}>{saving ? 'Posting…' : 'Submit donation'}<span aria-hidden="true">→</span></button></div></form></section>
}
