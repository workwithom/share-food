import { NavLink, useNavigate } from 'react-router-dom'
import { useUser } from '../context/UserContext.jsx'

const donorLinks = [['/donor', 'Dashboard', '▦'], ['/post', 'Post donation', '+'], ['/donations', 'My donations', '◇'], ['/requests', 'Collection requests', '↗'], ['/statistics', 'Statistics', '▤']]
const ngoLinks = [['/ngo', 'Dashboard', '▦'], ['/browse', 'Browse donations', '⌕'], ['/requests', 'My requests', '◇'], ['/history', 'Collection history', '↗'], ['/statistics', 'Statistics', '▤']]

export default function Sidebar() {
  const { user, logout } = useUser()
  const navigate = useNavigate()
  const links = user.role === 'Donor' ? donorLinks : ngoLinks
  const initials = (user.name || user.email || 'SF').slice(0, 2).toUpperCase()
  return <aside className="sidebar">
    <NavLink to={user.role === 'Donor' ? '/donor' : '/ngo'} className="brand"><span className="brand-mark">sf</span><span>sharefood<small>GOOD FOOD, SHARED</small></span></NavLink>
    <div className="nav-section-label">WORKSPACE</div>
    <nav className="side-nav" aria-label="Main navigation">{links.map(([to, label, icon]) => <NavLink key={to} to={to} end className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}><span className="nav-icon" aria-hidden="true">{icon}</span>{label}</NavLink>)}</nav>
    <div className="sidebar-bottom"><div className="sidebar-note"><span className="note-mark" aria-hidden="true">↗</span><strong>Good food. Better future.</strong><span>Every shared meal makes a difference.</span></div><button className="profile-mini" onClick={() => { logout(); navigate('/login') }}><span className="avatar">{initials}</span><span className="profile-copy"><strong>{user.name || user.email}</strong><small>{user.role} account</small></span><span className="logout-mark" aria-hidden="true">↪</span></button><button className="logout-link" onClick={() => { logout(); navigate('/login') }}>Log out</button></div>
  </aside>
}
