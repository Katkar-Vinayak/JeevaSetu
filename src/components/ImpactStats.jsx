import { Heart, TrendingUp, Award } from 'lucide-react'

export default function ImpactStats() {
  const stats = [
    {
      label: 'Lives Impacted',
      value: '12',
      icon: Heart,
      color: 'text-blood-red',
      bgColor: 'bg-blood-red',
    },
    {
      label: 'Years Donating',
      value: '3',
      icon: TrendingUp,
      color: 'text-blue-600',
      bgColor: 'bg-blue-600',
    },
    {
      label: 'Reliability Score',
      value: '94%',
      icon: Award,
      color: 'text-amber-600',
      bgColor: 'bg-amber-600',
    },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {stats.map((stat) => {
        const Icon = stat.icon
        return (
          <div key={stat.label} className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
            <div className="flex items-center gap-4">
              <div className={`p-3 ${stat.bgColor} bg-opacity-10 rounded-lg`}>
                <Icon className={`w-6 h-6 ${stat.color}`} />
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                <p className={`text-3xl font-bold ${stat.color}`}>{stat.value}</p>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
