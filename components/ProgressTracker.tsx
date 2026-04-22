export default function ProgressTracker({
  current,
  goal,
  status,
  lastRun,
}: {
  current: number
  goal: number
  status?: string
  lastRun?: string
}) {
  const percentage = goal > 0 ? Math.min((current / goal) * 100, 100) : 0
  const remaining = Math.max(goal - current, 0)

  return (
    <div className="glass-card rounded-2xl p-6 md:p-8">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-neon-cyan">🎯 Goal Progress</h2>
        {status && (
          <span className={`px-3 py-1 rounded-full text-xs font-mono font-bold ${
            status.toLowerCase() === 'running'
              ? 'bg-neon-green/20 text-neon-green border border-neon-green/50'
              : 'bg-gray-700/50 text-gray-300 border border-gray-600'
          }`}>
            {status.toUpperCase()}
          </span>
        )}
      </div>

      <div className="mb-4">
        <div className="flex justify-between items-end mb-2">
          <span className="text-4xl md:text-5xl font-black gradient-text">
            ${current.toFixed(2)}
          </span>
          <span className="text-lg md:text-xl text-gray-400">
            / ${goal.toFixed(2)}
          </span>
        </div>

        <div className="w-full h-6 bg-dark-800 rounded-full overflow-hidden border border-neon-purple/30">
          <div
            className="h-full bg-gradient-to-r from-neon-cyan via-neon-purple to-neon-pink transition-all duration-1000 relative"
            style={{ width: `${percentage}%` }}
          >
            <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
          </div>
        </div>

        <div className="flex justify-between mt-2 text-sm">
          <span className="text-neon-green font-mono">{percentage.toFixed(1)}% complete</span>
          <span className="text-gray-400 font-mono">${remaining.toFixed(2)} remaining</span>
        </div>
      </div>

      {lastRun && (
        <div className="mt-6 pt-4 border-t border-neon-purple/20 text-sm text-gray-400">
          <span className="font-mono">Last run:</span>{' '}
          <span className="text-neon-cyan">{new Date(lastRun).toLocaleString()}</span>
        </div>
      )}
    </div>
  )
}