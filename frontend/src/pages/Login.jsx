import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useUser } from '../context/UserContext.jsx'
import { getErrorMessage, login as loginRequest } from '../services/api.js'

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '', role: 'Donor' })
  const [error, setError] = useState('')
  const [demoNotice, setDemoNotice] = useState('')
  const [loading, setLoading] = useState(false)
  const { setUser } = useUser()
  const navigate = useNavigate()
  const location = useLocation()
  const update = (event) => setForm({ ...form, [event.target.name]: event.target.value })

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    setDemoNotice('')
    setLoading(true)
    try {
      const response = await loginRequest({ email: form.email.trim(), password: form.password, role: form.role })
      const payload = response.data?.user || response.data
      setUser({ ...payload, email: payload.email || form.email.trim(), name: payload.name || payload.fullName || form.email.split('@')[0], role: payload.role || form.role })
      navigate(location.state?.from || (form.role === 'Donor' ? '/donor' : '/ngo'), { replace: true })
    } catch (requestError) {
      if (!requestError.response || requestError.response.status === 404 || requestError.response.status >= 500) {
        setDemoNotice('Demo mode: the login API is not available yet. This temporary session is only held in memory.')
        setUser({ email: form.email.trim(), name: form.email.split('@')[0], role: form.role, demo: true })
        navigate(form.role === 'Donor' ? '/donor' : '/ngo', { replace: true })
      } else {
        setError(getErrorMessage(requestError))
      }
    } finally {
      setLoading(false)
    }
  }

  return <main className="login-layout"><section className="login-story"><div className="story-inner"><a className="brand brand-light" href="/login"><span className="brand-mark">sf</span><span>sharefood<small>GOOD FOOD, SHARED</small></span></a><div className="story-copy"><span className="eyebrow"><i /> FOOD HAS A FUTURE</span><h1>Good food<br />deserves <em>another</em><br />table.</h1><p>We bring generous local donors and community organizations together — so fresh food finds people, not landfills.</p><div className="story-impact"><div className="impact-avatars" aria-hidden="true"><span>J</span><span>M</span><span>A</span><span>+</span></div><span>Small acts, shared widely.<br /><strong>That&apos;s how communities thrive.</strong></span></div></div><div className="story-footer"><span>LOCAL FOOD, SHARED WITH CARE</span><span>© SHAREFOOD</span></div></div><div className="story-image" role="img" aria-label="Fresh produce ready to be shared" /></section>
    <section className="login-panel"><div className="login-card-wrap"><div className="login-kicker">WELCOME TO THE TABLE</div><h2>Good to see you.</h2><p className="login-subtitle">Sign in to make a little more good happen.</p>{error && <div className="notice notice-error" role="alert">{error}</div>}{demoNotice && <div className="notice notice-info" role="status">{demoNotice}</div>}
      <form className="login-form" onSubmit={handleSubmit}><label>Email address<input type="email" name="email" value={form.email} onChange={update} placeholder="you@example.com" autoComplete="email" required /></label><label>Password<input type="password" name="password" value={form.password} onChange={update} placeholder="Enter your password" autoComplete="current-password" required minLength="4" /></label><fieldset className="role-field"><legend>I&apos;m joining as a</legend><div className="role-options">{['Donor', 'NGO'].map((role) => <label key={role} className={`role-option ${form.role === role ? 'selected' : ''}`}><input type="radio" name="role" value={role} checked={form.role === role} onChange={update} /><span className="role-icon" aria-hidden="true">{role === 'Donor' ? '✳' : '⌂'}</span><span><strong>{role}</strong><small>{role === 'Donor' ? 'Share surplus food' : 'Find food for your community'}</small></span></label>)}</div></fieldset><button type="submit" className="button button-primary login-submit" disabled={loading}>{loading ? 'Signing you in…' : 'Continue'}<span aria-hidden="true">→</span></button></form>
      <p className="demo-hint"><span aria-hidden="true">i</span> Demo login: enter any email and password to explore.</p><div className="login-privacy">By continuing, you&apos;re helping good food find a good home.</div></div></section></main>
}
