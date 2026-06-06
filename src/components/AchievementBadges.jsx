export default function AchievementBadges() {
  const badges = [
    {
      emoji: '🏆',
      label: 'Champion Donor',
      color: 'bg-yellow-500',
    },
    {
      emoji: '⚡',
      label: 'Quick Responder',
      color: 'bg-blue-500',
    },
    {
      emoji: '❤️',
      label: 'Life Saver',
      color: 'bg-blood-red',
    },
  ]

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
      <h3 className="text-lg font-bold text-gray-900 mb-6">Your Achievements</h3>
      
      <div className="flex flex-wrap gap-4">
        {badges.map((badge) => (
          <div
            key={badge.label}
            className="flex flex-col items-center gap-3 p-4 rounded-lg bg-gray-50 border border-gray-100 hover:border-gray-300 transition-colors"
          >
            <div className={`w-16 h-16 ${badge.color} rounded-full flex items-center justify-center text-3xl shadow-md`}>
              {badge.emoji}
            </div>
            <p className="text-sm font-semibold text-gray-900 text-center">{badge.label}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
