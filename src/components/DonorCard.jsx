import { TrendingDown } from 'lucide-react'

const DONORS = [
  { id: 'BB-4521', initials: 'AR', bg: 'bg-blue-500', bloodGroup: 'O+', distance: '2.1 km', matchScore: 112, churnRisk: 'LOW' },
  { id: 'BB-7823', initials: 'PJ', bg: 'bg-purple-500', bloodGroup: 'O+', distance: '1.8 km', matchScore: 108, churnRisk: 'LOW' },
  { id: 'BB-5634', initials: 'MK', bg: 'bg-pink-500', bloodGroup: 'O+', distance: '3.2 km', matchScore: 105, churnRisk: 'LOW' },
  { id: 'BB-8901', initials: 'SK', bg: 'bg-green-500', bloodGroup: 'O+', distance: '2.5 km', matchScore: 110, churnRisk: 'MEDIUM' },
  { id: 'BB-2456', initials: 'RD', bg: 'bg-yellow-500', bloodGroup: 'O+', distance: '4.1 km', matchScore: 103, churnRisk: 'LOW' },
  { id: 'BB-3789', initials: 'VK', bg: 'bg-orange-500', bloodGroup: 'O+', distance: '2.8 km', matchScore: 107, churnRisk: 'LOW' },
  { id: 'BB-6012', initials: 'AV', bg: 'bg-indigo-500', bloodGroup: 'O+', distance: '1.5 km', matchScore: 111, churnRisk: 'LOW' },
  { id: 'BB-9234', initials: 'NM', bg: 'bg-red-500', bloodGroup: 'O+', distance: '3.5 km', matchScore: 106, churnRisk: 'MEDIUM' },
]

const getChurnColor = (risk) => {
  switch (risk) {
    case 'LOW':
      return 'bg-green-100 text-green-800'
    case 'MEDIUM':
      return 'bg-amber-100 text-amber-800'
    case 'HIGH':
      return 'bg-red-100 text-red-800'
    default:
      return 'bg-gray-100 text-gray-800'
  }
}

export default function DonorCard() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
      {DONORS.map((donor) => (
        <div key={donor.id} className="bg-white rounded-lg border border-gray-200 p-3 hover:shadow-md transition-shadow">
          {/* Avatar */}
          <div className={`${donor.bg} w-10 h-10 rounded-full flex items-center justify-center text-white font-bold mb-2`}>
            {donor.initials}
          </div>

          {/* Donor Info */}
          <p className="text-xs text-gray-600 font-medium">ID: {donor.id}</p>
          <p className="text-sm font-semibold text-gray-900">{donor.bloodGroup}</p>
          
          {/* Distance */}
          <p className="text-xs text-gray-600 mt-2">{donor.distance}</p>
          
          {/* Match Score */}
          <div className="mt-2 flex items-center justify-between">
            <span className="text-xs font-semibold text-blood-red">{donor.matchScore}</span>
            <span className="text-xs text-gray-600">match</span>
          </div>

          {/* Churn Risk */}
          <div className={`mt-2 inline-block px-2 py-1 rounded text-xs font-semibold ${getChurnColor(donor.churnRisk)}`}>
            {donor.churnRisk}
          </div>
        </div>
      ))}
    </div>
  )
}
