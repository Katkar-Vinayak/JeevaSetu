import { useState, useEffect } from 'react'

const SAMPLE_EVENTS = [
  "✅ Panel healed: donor replaced for patient RK-2891",
  "🔍 Match Agent: found 1992 compatible O+ donors",
  "⚠️ Churn Alert: 3 donors flagged in Vijayawada",
  "📅 Scheduler: 47 patients need transfusion in 7 days",
  "✅ Successful match: Patient TP-5623 assigned donor",
  "🔍 Database scan: 234 new donors registered",
  "⚠️ Critical: 12 donors missed appointments",
  "📅 Batch processing: 156 transfusions scheduled",
  "✅ Donor retention: incentive sent to 89 at-risk donors",
  "🔍 AI analysis: predicted 5 patient emergencies",
]

export default function LiveActivityFeed({ events: initialEvents }) {
  const [events, setEvents] = useState(initialEvents || [])
  const [eventIndex, setEventIndex] = useState(0)

  useEffect(() => {
    if (initialEvents && initialEvents.length > 0) {
      setEvents(initialEvents)
      return
    }

    // Initialize with first event
    setEvents([{
      id: 0,
      text: SAMPLE_EVENTS[0],
      timestamp: new Date(),
    }])
    setEventIndex(1)

    // Add new event every 4 seconds
    const interval = setInterval(() => {
      setEventIndex(prev => {
        const nextIndex = prev % SAMPLE_EVENTS.length
        setEvents(prev => [
          {
            id: Date.now(),
            text: SAMPLE_EVENTS[nextIndex],
            timestamp: new Date(),
          },
          ...prev.slice(0, 8)
        ])
        return (prev + 1) % SAMPLE_EVENTS.length
      })
    }, 4000)

    return () => clearInterval(interval)
  }, [initialEvents])

  const formatTime = (date) => {
    const now = new Date()
    const diff = Math.floor((now - date) / 1000)
    
    if (diff < 60) return `${diff}s ago`
    if (diff < 3600) return `${Math.floor(diff / 60)}m ago`
    return `${Math.floor(diff / 3600)}h ago`
  }

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm h-full">
      <h2 className="text-lg font-bold text-gray-900 mb-4">Live Agent Activity</h2>
      
      <div className="space-y-3 max-h-96 overflow-y-auto">
        {events.map((event) => (
          <div 
            key={event.id}
            className="text-sm text-gray-700 pb-3 border-b border-gray-100 last:border-b-0 animate-in fade-in slide-in-from-top-2 duration-300"
          >
            <div className="flex items-start gap-2">
              <span className="flex-shrink-0">{event.text.charAt(0)}</span>
              <div className="flex-1">
                <p className="text-gray-700">{event.text.slice(1)}</p>
                <p className="text-xs text-gray-500 mt-1">{formatTime(event.timestamp)}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
