import { useState, useEffect } from 'react'
import { Droplet, Users, Activity, AlertTriangle, BarChart3, TrendingDown } from 'lucide-react'
import Navbar from '../components/Navbar'
import Header from '../components/Header'
import StatCard from '../components/StatCard'
import LiveActivityFeed from '../components/LiveActivityFeed'
import ChurnRiskChart from '../components/ChurnRiskChart'
import PanelHealthTable from '../components/PanelHealthTable'
import LiveDemoModal from '../components/LiveDemoModal'

export default function AdminDashboard() {
  const [isDemoOpen, setIsDemoOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [events, setEvents] = useState([
    {
      id: 'initial',
      text: "Panel healed: donor replaced for patient RK-2891",
      timestamp: new Date(),
    }
  ])

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 500)
    return () => clearTimeout(timer)
  }, [])

  const handleDemoComplete = () => {
    const newEvent = {
      id: Date.now(),
      text: "Panel healed! Donor BB-4521 replaced with BB-7823 (score: 107)",
      timestamp: new Date(),
    }
    setEvents(prev => [newEvent, ...prev])
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <Header demoButton={true} isDemoOpen={isDemoOpen} onDemoClick={() => setIsDemoOpen(true)} />
        <main className="max-w-7xl mx-auto px-4 py-8 space-y-8">
          {/* Stats Skeleton */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="bg-white rounded-lg p-6 animate-pulse">
                <div className="h-4 bg-gray-200 rounded w-20 mb-4"></div>
                <div className="h-8 bg-gray-200 rounded w-32"></div>
              </div>
            ))}
          </div>

          {/* Content Skeleton */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="bg-white rounded-lg p-6 animate-pulse">
              <div className="h-6 bg-gray-200 rounded w-32 mb-4"></div>
              <div className="space-y-3">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="h-4 bg-gray-200 rounded"></div>
                ))}
              </div>
            </div>
            <div className="lg:col-span-2 space-y-8">
              <div className="bg-white rounded-lg p-6 animate-pulse h-64"></div>
              <div className="bg-white rounded-lg p-6 animate-pulse h-80"></div>
            </div>
          </div>
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <Header demoButton={true} isDemoOpen={isDemoOpen} onDemoClick={() => setIsDemoOpen(true)} />
      <LiveDemoModal isOpen={isDemoOpen} onClose={() => setIsDemoOpen(false)} onComplete={handleDemoComplete} />
      
      <main className="max-w-7xl mx-auto px-4 py-8 space-y-8">
        {/* Stats Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard 
            label="Total Donors"
            value="6,791"
            icon={<Users className="w-5 h-5" />}
          />
          <StatCard 
            label="Active Panels"
            value="1,240"
            icon={<Droplet className="w-5 h-5" />}
          />
          <StatCard 
            label="Transfusions This Month"
            value="847"
            icon={<Activity className="w-5 h-5" />}
          />
          <StatCard 
            label="High Churn Risk Donors"
            value="234"
            icon={<AlertTriangle className="w-5 h-5" />}
          />
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Live Activity Feed */}
          <div className="lg:col-span-1">
            <LiveActivityFeed events={events} />
          </div>

          {/* Right Column - Charts and Table */}
          <div className="lg:col-span-2 space-y-8">
            {/* Churn Risk Chart */}
            <ChurnRiskChart />

            {/* Panel Health Table */}
            <PanelHealthTable />
          </div>
        </div>
      </main>
    </div>
  )
}
