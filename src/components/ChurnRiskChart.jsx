import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell } from 'recharts'

const CHURN_DATA = [
  { city: 'Hyderabad', churnRisk: 89 },
  { city: 'Vijayawada', churnRisk: 67 },
  { city: 'Chennai', churnRisk: 54 },
  { city: 'Mumbai', churnRisk: 43 },
  { city: 'Delhi', churnRisk: 38 },
  { city: 'Bengaluru', churnRisk: 31 },
  { city: 'Pune', churnRisk: 28 },
  { city: 'Kolkata', churnRisk: 22 },
]

const getBarColor = (value) => {
  if (value > 50) return '#B91C1C' // blood-red for >50
  if (value > 30) return '#F59E0B' // amber for >30
  return '#10B981' // green for rest
}

export default function ChurnRiskChart() {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
      <h2 className="text-lg font-bold text-gray-900 mb-4">Churn Risk by City</h2>
      
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={CHURN_DATA}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis 
            dataKey="city" 
            tick={{ fill: '#6b7280', fontSize: 12 }}
            axisLine={{ stroke: '#e5e7eb' }}
          />
          <YAxis 
            tick={{ fill: '#6b7280', fontSize: 12 }}
            axisLine={{ stroke: '#e5e7eb' }}
          />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: '#fff', 
              border: '1px solid #e5e7eb',
              borderRadius: '0.5rem'
            }}
            labelStyle={{ color: '#111827' }}
          />
          <Bar dataKey="churnRisk" radius={[8, 8, 0, 0]}>
            {CHURN_DATA.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={getBarColor(entry.churnRisk)} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>

      <div className="mt-4 flex items-center gap-6 text-sm">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded bg-blood-red"></div>
          <span className="text-gray-600">High Risk (&gt;50)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded bg-amber-400"></div>
          <span className="text-gray-600">Medium Risk (&gt;30)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded bg-green-500"></div>
          <span className="text-gray-600">Low Risk</span>
        </div>
      </div>
    </div>
  )
}
