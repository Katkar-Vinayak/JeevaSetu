import { useState, useEffect } from 'react'
import { Shield, CheckCircle } from 'lucide-react'
import Navbar from '../components/Navbar'
import PanelRing from '../components/PanelRing'
import DonorCard from '../components/DonorCard'

const TRANSFUSION_TIMELINE = [
  { date: '2026-05-20', label: 'May 20' },
  { date: '2026-04-22', label: 'Apr 22' },
  { date: '2026-03-25', label: 'Mar 25' },
]

export default function PatientPortal() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 500)
    return () => clearTimeout(timer)
  }, [])

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <main className="max-w-6xl mx-auto px-4 py-8">
          {/* Patient Card Skeleton */}
          <div className="bg-white rounded-lg p-8 mb-8 animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-40 mb-4"></div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="h-20 bg-gray-200 rounded"></div>
              ))}
            </div>
          </div>

          {/* Panel Status Skeleton */}
          <div className="bg-white rounded-lg p-8 animate-pulse">
            <div className="h-6 bg-gray-200 rounded w-32 mb-4"></div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                <div key={i} className="h-24 bg-gray-200 rounded"></div>
              ))}
            </div>
          </div>
        </main>
      </div>
    )
  }

  const daysUntilTransfusion = Math.ceil((new Date('2026-06-13') - new Date()) / (1000 * 60 * 60 * 24))

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <main className="max-w-6xl mx-auto px-4 py-8 space-y-8">
        {/* Patient Info Card */}
        <div className="bg-white rounded-lg border border-gray-200 p-8 shadow-sm">
          <div className="flex items-start justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Ravi Kumar</h1>
              <p className="text-gray-600 mt-2">Patient ID: <span className="font-semibold text-gray-900">BB-P-2891</span></p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Blood Group */}
            <div className="border-l-4 border-blood-red pl-4">
              <p className="text-sm text-gray-600 mb-1">Blood Group</p>
              <p className="text-2xl font-bold text-blood-red">O Positive</p>
            </div>

            {/* Next Transfusion */}
            <div className="border-l-4 border-amber-500 pl-4">
              <p className="text-sm text-gray-600 mb-1">Next Transfusion</p>
              <p className="text-lg font-bold text-amber-700">June 13, 2026</p>
              <p className="text-xs text-amber-600 mt-1">{daysUntilTransfusion} days away</p>
            </div>

            {/* Hospital */}
            <div className="border-l-4 border-blue-500 pl-4">
              <p className="text-sm text-gray-600 mb-1">Hospital</p>
              <p className="text-lg font-bold text-blue-700">Nizam's Institute</p>
              <p className="text-xs text-blue-600 mt-1">Hyderabad</p>
            </div>
          </div>
        </div>

        {/* Self-Healing Alert */}
        <div className="bg-blue-50 border-l-4 border-blue-500 rounded-lg p-6">
          <div className="flex items-start gap-4">
            <Shield className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
            <div>
              <h3 className="font-bold text-blue-900">🛡️ Sentinel Active</h3>
              <p className="text-blue-800 mt-2">
                Your panel was automatically healed <strong>2 hours ago</strong>. One donor became inactive and was replaced with a better match (score: 107)
              </p>
            </div>
          </div>
        </div>

        {/* Panel Status */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Ring Chart */}
          <div className="bg-white rounded-lg border border-gray-200 p-8 shadow-sm">
            <h2 className="text-lg font-bold text-gray-900 mb-6">Your Donor Panel</h2>
            <PanelRing />
          </div>

          {/* Donor Cards */}
          <div className="lg:col-span-2">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Active Donors</h2>
            <DonorCard />
          </div>
        </div>

        {/* Transfusion Timeline */}
        <div className="bg-white rounded-lg border border-gray-200 p-8 shadow-sm">
          <h2 className="text-lg font-bold text-gray-900 mb-8">Transfusion History</h2>
          
          <div className="space-y-6">
            {TRANSFUSION_TIMELINE.map((trans, idx) => (
              <div key={trans.date} className="flex items-center gap-4">
                {/* Timeline dot */}
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                    <CheckCircle className="w-6 h-6 text-green-600" />
                  </div>
                  {idx < TRANSFUSION_TIMELINE.length - 1 && (
                    <div className="w-1 h-16 bg-green-200 mt-2"></div>
                  )}
                </div>

                {/* Event info */}
                <div>
                  <p className="font-bold text-gray-900">{trans.label}</p>
                  <p className="text-sm text-gray-600">Successfully completed transfusion</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}
