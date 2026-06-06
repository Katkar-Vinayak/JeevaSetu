import { AlertCircle } from 'lucide-react'

export default function IncomingRequestCard({ onConfirm }) {
  return (
    <div className="bg-white border-2 border-blood-red rounded-lg p-8 shadow-sm relative overflow-hidden">
      {/* Pulse animation background */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blood-red opacity-5 rounded-full animate-pulse"></div>

      <div className="relative z-10">
        {/* Header with Icon */}
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-blood-red rounded-lg animate-pulse">
            <AlertCircle className="w-6 h-6 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-blood-red">Urgent: Blood needed</h2>
        </div>

        {/* Request Details */}
        <div className="space-y-4 mb-6">
          <div className="flex items-start gap-3">
            <span className="text-blood-red font-bold">•</span>
            <div>
              <p className="text-gray-600 text-sm">Patient needs</p>
              <p className="text-lg font-semibold text-gray-900">O Positive in Hyderabad</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <span className="text-blood-red font-bold">•</span>
            <div>
              <p className="text-gray-600 text-sm">Distance from you</p>
              <p className="text-lg font-semibold text-gray-900">3.2 km away</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <span className="text-blood-red font-bold">•</span>
            <div>
              <p className="text-gray-600 text-sm">Compatibility Match Score</p>
              <div className="flex items-center gap-2 mt-1">
                <div className="flex-1 bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-gradient-to-r from-blood-red to-blood-red-light h-2 rounded-full" 
                    style={{ width: '92%' }}
                  ></div>
                </div>
                <p className="text-lg font-bold text-blood-red">110/120</p>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4 pt-6 border-t border-gray-200">
          <button
            onClick={onConfirm}
            className="flex-1 bg-blood-red hover:bg-blood-red-dark text-white font-semibold py-3 rounded-lg transition-colors"
          >
            Confirm Availability
          </button>
          <button
            className="flex-1 border-2 border-gray-300 hover:border-gray-400 text-gray-700 font-semibold py-3 rounded-lg transition-colors bg-white hover:bg-gray-50"
          >
            Unavailable
          </button>
        </div>
      </div>
    </div>
  )
}
