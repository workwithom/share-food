import { useNavigate } from 'react-router-dom'
import { useUser } from '../context/UserContext.jsx'

export default function Navbar() {
  const { user, logout } = useUser()
  const navigate = useNavigate()
  const name = user.name || user.email?.split('@')[0] || 'there'
  return <header className="topbar"><div className="mobile-brand"><span className="brand-mark">sf</span><strong>sharefood</strong></div><span className="topbar-greeting">A little good goes a long way.</span>{user.demo && <span className="demo-session-badge" role="status">Demo session · in-memory</span>}<div className="topbar-user"><button className="notification-button" aria-label="Notifications"><span aria-hidden="true">♧</span><i /></button><span className="topbar-divider" /><span className="user-label">Welcome, <strong>{name.split(/[ ._-]/)[0]}</strong></span><span className="avatar top-avatar">{(user.name || user.email || 'SF').slice(0, 2).toUpperCase()}</span><button className="mobile-logout" onClick={() => { logout(); navigate('/login') }} aria-label="Log out">↪</button></div></header>
}
