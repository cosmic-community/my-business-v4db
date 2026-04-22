'use client'

import { useState } from 'react'

export default function GoButton({ status }: { status?: string }) {
  const [isRunning, setIsRunning] = useState(status === 'Running' || status === 'running')
  const [clicked, setClicked] = useState(false)

  const handleClick = () => {
    setClicked(true)
    setIsRunning(!isRunning)
    setTimeout(() => setClicked(false), 800)
  }

  return (
    <div className="flex flex-col items-center gap-4">
      <button
        onClick={handleClick}
        className={`
          relative group
          w-48 h-48 md:w-64 md:h-64 rounded-full
          font-black text-5xl md:text-6xl
          transition-all duration-300
          ${isRunning
            ? 'bg-gradient-to-br from-red-500 via-red-600 to-red-800 text-white shadow-[0_0_60px_rgba(239,68,68,0.7)]'
            : 'bg-gradient-to-br from-neon-green via-green-500 to-emerald-600 text-dark-900 shadow-neon-green animate-pulse-glow'
          }
          ${clicked ? 'scale-95' : 'hover:scale-105'}
          active:scale-95
        `}
      >
        <span className="relative z-10 drop-shadow-lg">
          {isRunning ? 'STOP' : 'GO!'}
        </span>
        <div className="absolute inset-0 rounded-full border-4 border-white/20 group-hover:border-white/40 transition-colors"></div>
        {isRunning && (
          <div className="absolute inset-0 rounded-full border-4 border-white/40 animate-ping"></div>
        )}
      </button>

      <div className="text-center">
        <p className={`text-lg md:text-xl font-bold ${isRunning ? 'text-red-400' : 'text-neon-green'}`}>
          {isRunning ? '🔴 HARVESTING...' : '🟢 READY TO LAUNCH'}
        </p>
        <p className="text-gray-500 text-sm mt-1">
          {isRunning ? 'AI is scouring the web...' : 'Press GO! to start the harvester'}
        </p>
      </div>
    </div>
  )
}