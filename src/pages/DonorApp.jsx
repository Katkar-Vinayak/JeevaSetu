import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import Navbar from '../components/Navbar'
import DonorProfile from '../components/DonorProfile'
import IncomingRequestCard from '../components/IncomingRequestCard'
import ImpactStats from '../components/ImpactStats'
import AchievementBadges from '../components/AchievementBadges'

export default function DonorApp() {
  const navigate = useNavigate()
  const [showSuccess, setShowSuccess] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 500)
    return () => clearTimeout(timer)
  }, [])

  const handleConfirm = () => {
    setShowSuccess(true)
    setTimeout(() => setShowSuccess(false), 5000)
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <main className="max-w-4xl mx-auto px-4 py-8">
          {/* Donor Profile Skeleton */}
          <div className="bg-white rounded-lg p-8 mb-6 animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-40 mb-4"></div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="h-20 bg-gray-200 rounded"></div>
              ))}
            </div>
          </div>

          {/* Request Card Skeleton */}
          <div className="bg-white rounded-lg p-8 mb-6 animate-pulse">
            <div className="h-32 bg-gray-200 rounded"></div>
          </div>

          {/* Stats Skeleton */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-white rounded-lg p-6 animate-pulse h-32"></div>
            ))}
          </div>
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <main className="max-w-4xl mx-auto px-4 py-8 space-y-6">
        {/* Success Message */}
        {showSuccess && (
          <div className="bg-green-50 border border-green-200 rounded-lg p-4 animate-in fade-in slide-in-from-top-2">
            <p className="text-green-800 font-medium">
              ✅ Thank you! The coordination team will contact you shortly.
            </p>
          </div>
        )}

        {/* Donor Profile Card */}
        <DonorProfile />

        {/* Incoming Request Card */}
        <IncomingRequestCard onConfirm={handleConfirm} />

        {/* Impact Stats */}
        <ImpactStats />

        {/* Achievement Badges */}
        <AchievementBadges />
      </main>
    </div>
  )
}
