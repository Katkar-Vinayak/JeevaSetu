import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts'

export default function PanelRing() {
  const data = [
    { name: 'Active', value: 8 },
    { name: 'Inactive', value: 2 },
  ]

  const COLORS = ['#B91C1C', '#E5E7EB']

  return (
    <div className="flex flex-col items-center gap-4">
      <ResponsiveContainer width="100%" height={200}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={90}
            paddingAngle={0}
            dataKey="value"
            startAngle={90}
            endAngle={450}
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index]} />
            ))}
          </Pie>
        </PieChart>
      </ResponsiveContainer>
      
      <div className="text-center">
        <p className="text-4xl font-bold text-blood-red">8/10</p>
        <p className="text-sm text-gray-600 mt-1">Active Donors</p>
      </div>
    </div>
  )
}
