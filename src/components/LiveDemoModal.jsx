import { useState, useEffect } from 'react'
import { X } from 'lucide-react'

export default function LiveDemoModal({ isOpen, onClose, onComplete }) {
  const [step, setStep] = useState(0)

  useEffect(() => {
    if (!isOpen) {
      setStep(0)
      return
    }

    if (step === 0) {
      const timer = setTimeout(() => setStep(1), 2000)
      return () => clearTimeout(timer)
    } else if (step === 1) {
      const timer = setTimeout(() => setStep(2), 2000)
      return () => clearTimeout(timer)
    } else if (step === 2) {
      setTimeout(() => {
        onComplete()
        onClose()
      }, 1500)
    }
  }, [isOpen, step, onClose, onComplete])

  if (!isOpen) return null

  const messages = [
    "🔴 Simulating donor going inactive...",
    "🔍 Heal Agent triggered...",
    "✅ Panel healed! Donor BB-4521 replaced with BB-7823 (score: 107)"
  ]

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-8 max-w-md w-full shadow-xl">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-900">Live Demo</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-4">
          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`p-4 rounded-lg transition-all ${
                idx <= step
                  ? 'bg-green-50 border border-green-200'
                  : 'bg-gray-50 border border-gray-200'
              }`}
            >
              <p className={`font-medium ${idx <= step ? 'text-green-900' : 'text-gray-500'}`}>
                {msg}
              </p>
              {idx === step && idx < messages.length - 1 && (
                <div className="mt-3 flex gap-1">
                  <div className="w-2 h-2 bg-blood-red rounded-full animate-pulse"></div>
                  <div className="w-2 h-2 bg-blood-red rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
                  <div className="w-2 h-2 bg-blood-red rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
