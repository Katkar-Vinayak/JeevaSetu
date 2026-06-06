import { Droplet } from 'lucide-react'

export default function Header({ demoButton, isDemoOpen, onDemoClick }) {
  return (
    <header className="bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blood-red rounded-lg">
              <Droplet className="w-6 h-6 text-white fill-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">BloodBridge Sentinel</h1>
              <p className="text-sm text-gray-600">Blood Warriors Foundation</p>
            </div>
          </div>

          {demoButton && (
            <button
              onClick={onDemoClick}
              disabled={isDemoOpen}
              className="px-4 py-2 bg-red-500 hover:bg-red-600 disabled:bg-red-400 text-white font-semibold rounded-lg transition-colors flex items-center gap-2"
            >
              <span className="inline-block w-3 h-3 bg-red-700 rounded-full animate-pulse"></span>
              LIVE DEMO
            </button>
          )}
        </div>
      </div>
    </header>
  )
}
