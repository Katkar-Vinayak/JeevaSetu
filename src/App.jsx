import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import AdminDashboard from './pages/AdminDashboard'
import DonorApp from './pages/DonorApp'
import PatientPortal from './pages/PatientPortal'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<AdminDashboard />} />
        <Route path="/donor" element={<DonorApp />} />
        <Route path="/patient" element={<PatientPortal />} />
      </Routes>
    </Router>
  )
}

export default App
