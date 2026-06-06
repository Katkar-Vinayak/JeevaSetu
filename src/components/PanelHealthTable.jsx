import { AlertCircle, Heart } from 'lucide-react'

const PANEL_DATA = [
  {
    id: 'TP-1001',
    bloodGroup: 'O+',
    activeDonors: 8,
    churnRisk: 2,
    lastHealed: '2 days ago',
    status: 'Healthy',
  },
  {
    id: 'TP-2891',
    bloodGroup: 'B+',
    activeDonors: 5,
    churnRisk: 3,
    lastHealed: '5 days ago',
    status: 'At Risk',
  },
  {
    id: 'TP-3456',
    bloodGroup: 'A-',
    activeDonors: 2,
    churnRisk: 4,
    lastHealed: '10 days ago',
    status: 'Critical',
  },
  {
    id: 'TP-4789',
    bloodGroup: 'AB+',
    activeDonors: 7,
    churnRisk: 1,
    lastHealed: '1 day ago',
    status: 'Healthy',
  },
  {
    id: 'TP-5623',
    bloodGroup: 'O-',
    activeDonors: 3,
    churnRisk: 3,
    lastHealed: '7 days ago',
    status: 'At Risk',
  },
]

const getStatusColor = (status) => {
  switch (status) {
    case 'Healthy':
      return 'bg-green-100 text-green-800'
    case 'At Risk':
      return 'bg-amber-100 text-amber-800'
    case 'Critical':
      return 'bg-red-100 text-red-800'
    default:
      return 'bg-gray-100 text-gray-800'
  }
}

const getStatusIcon = (status) => {
  switch (status) {
    case 'Healthy':
      return <Heart className="w-4 h-4" />
    case 'At Risk':
      return <AlertCircle className="w-4 h-4" />
    case 'Critical':
      return <AlertCircle className="w-4 h-4" />
    default:
      return null
  }
}

export default function PanelHealthTable() {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
      <h2 className="text-lg font-bold text-gray-900 mb-4">Panel Health Overview</h2>
      
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left py-3 px-4 font-semibold text-gray-900">Patient ID</th>
              <th className="text-left py-3 px-4 font-semibold text-gray-900">Blood Group</th>
              <th className="text-center py-3 px-4 font-semibold text-gray-900">Active Donors</th>
              <th className="text-center py-3 px-4 font-semibold text-gray-900">Churn Risk</th>
              <th className="text-left py-3 px-4 font-semibold text-gray-900">Last Healed</th>
              <th className="text-center py-3 px-4 font-semibold text-gray-900">Status</th>
            </tr>
          </thead>
          <tbody>
            {PANEL_DATA.map((row, idx) => (
              <tr 
                key={row.id} 
                className={idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'}
              >
                <td className="py-3 px-4 font-medium text-gray-900">{row.id}</td>
                <td className="py-3 px-4 text-gray-700">{row.bloodGroup}</td>
                <td className="py-3 px-4 text-center">
                  <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-blood-red bg-opacity-10 text-blood-red font-semibold text-xs">
                    {row.activeDonors}
                  </span>
                </td>
                <td className="py-3 px-4 text-center text-gray-700">{row.churnRisk}</td>
                <td className="py-3 px-4 text-gray-600">{row.lastHealed}</td>
                <td className="py-3 px-4 text-center">
                  <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full font-medium ${getStatusColor(row.status)}`}>
                    {getStatusIcon(row.status)}
                    {row.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
