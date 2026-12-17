import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { useUser } from './context/UserContext.jsx'
import Sidebar from './components/Sidebar.jsx'
import Navbar from './components/Navbar.jsx'
import Login from './pages/Login.jsx'
import DonorDashboard from './pages/DonorDashboard.jsx'
import NgoDashboard from './pages/NgoDashboard.jsx'
import BrowseDonations from './pages/BrowseDonations.jsx'
import PostDonation from './pages/PostDonation.jsx'
import MyDonations from './pages/MyDonations.jsx'
import CollectionPage from './pages/CollectionPage.jsx'

function ProtectedLayout() {
  const { user } = useUser()
  const location = useLocation()
  if (!user) return <Navigate to="/login" replace state={{ from: location.pathname }} />
  return <div className="app-shell"><Sidebar /><div className="main-column"><Navbar /><main className="page-content"><Routes>
    <Route path="/donor" element={user.role === 'Donor' ? <DonorDashboard /> : <Navigate to="/ngo" replace />} />
    <Route path="/ngo" element={user.role === 'NGO' ? <NgoDashboard /> : <Navigate to="/donor" replace />} />
    <Route path="/browse" element={user.role === 'NGO' ? <BrowseDonations /> : <Navigate to="/donor" replace />} />
    <Route path="/post" element={user.role === 'Donor' ? <PostDonation /> : <Navigate to="/ngo" replace />} />
    <Route path="/donations" element={user.role === 'Donor' ? <MyDonations /> : <Navigate to="/ngo" replace />} />
    <Route path="/requests" element={<CollectionPage title={user.role === 'Donor' ? 'Collection requests' : 'My requests'} description="Your collection activity will appear here when the request API is connected." />} />
    <Route path="/history" element={<CollectionPage title="Collection history" description="Completed collections will be listed here." />} />
    <Route path="/statistics" element={<CollectionPage title="Impact statistics" description="Your impact statistics will appear here as donation data becomes available." />} />
    <Route path="*" element={<Navigate to={user.role === 'Donor' ? '/donor' : '/ngo'} replace />} />
  </Routes></main></div></div>
}

export default function App() {
  const { user } = useUser()
  return <Routes><Route path="/login" element={user ? <Navigate to={user.role === 'Donor' ? '/donor' : '/ngo'} replace /> : <Login />} /><Route path="/*" element={<ProtectedLayout />} /></Routes>
}
