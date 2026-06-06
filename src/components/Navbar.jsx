import { Link, useLocation } from 'react-router-dom'
import { Droplet } from 'lucide-react'

export default function Navbar() {
  const location = useLocation()

  const isActive = (path) => location.pathname === path

  return (
    <nav className="bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <div className="p-2 bg-blood-red rounded-lg">
            <Droplet className="w-5 h-5 text-white fill-white" />
          </div>
          <span className="font-bold text-lg text-gray-900">BloodBridge Sentinel</span>
        </Link>

        {/* Nav Links */}
        <div className="flex items-center gap-8">
          <Link
            to="/"
            className={`font-medium transition-colors ${
              isActive('/') 
                ? 'text-blood-red border-b-2 border-blood-red pb-1' 
                : 'text-gray-600 hover:text-blood-red'
            }`}
          >
            Dashboard
          </Link>
          <Link
            to="/donor"
            className={`font-medium transition-colors ${
              isActive('/donor') 
                ? 'text-blood-red border-b-2 border-blood-red pb-1' 
                : 'text-gray-600 hover:text-blood-red'
            }`}
          >
            Donor
          </Link>
          <Link
            to="/patient"
            className={`font-medium transition-colors ${
              isActive('/patient') 
                ? 'text-blood-red border-b-2 border-blood-red pb-1' 
                : 'text-gray-600 hover:text-blood-red'
            }`}
          >
            Patient
          </Link>
        </div>
      </div>
    </nav>
  )
}
