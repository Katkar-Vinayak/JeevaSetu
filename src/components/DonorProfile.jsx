import { CheckCircle } from 'lucide-react'

export default function DonorProfile() {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-8 shadow-sm">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Arjun Reddy</h1>
          <p className="text-gray-600 mt-1">Bridge ID: <span className="font-semibold text-gray-900">BB-4521</span></p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-green-50 rounded-full border border-green-200">
          <CheckCircle className="w-5 h-5 text-green-600" />
          <span className="font-semibold text-green-700">Active</span>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-8">
        {/* Blood Group */}
        <div className="border-l-4 border-blood-red pl-4">
          <p className="text-sm text-gray-600 mb-1">Blood Group</p>
          <p className="text-2xl font-bold text-blood-red">O Positive</p>
        </div>

        {/* Donations */}
        <div className="border-l-4 border-blue-500 pl-4">
          <p className="text-sm text-gray-600 mb-1">Donations</p>
          <p className="text-2xl font-bold text-blue-600">12</p>
        </div>

        {/* Next Eligible */}
        <div className="border-l-4 border-amber-500 pl-4">
          <p className="text-sm text-gray-600 mb-1">Next Eligible</p>
          <p className="text-lg font-bold text-amber-700">2026-07-15</p>
        </div>

        {/* Years Donating */}
        <div className="border-l-4 border-purple-500 pl-4">
          <p className="text-sm text-gray-600 mb-1">Member Since</p>
          <p className="text-lg font-bold text-purple-700">2023</p>
        </div>
      </div>
    </div>
  )
}
