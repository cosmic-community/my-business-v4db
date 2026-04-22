'use client'

import { useState } from 'react'

export default function WalletConfig({
  paypal,
  solana,
  goal,
}: {
  paypal: string
  solana: string
  goal: number
}) {
  const [paypalInput, setPaypalInput] = useState(paypal)
  const [solanaInput, setSolanaInput] = useState(solana)
  const [goalInput, setGoalInput] = useState(goal.toString())

  return (
    <div className="glass-card rounded-2xl p-6 space-y-5">
      <h2 className="text-2xl font-bold text-neon-purple">⚙️ Configuration</h2>

      <div>
        <label className="block text-sm font-mono text-neon-cyan mb-2">
          💳 PayPal Account
        </label>
        <input
          type="email"
          value={paypalInput}
          onChange={(e) => setPaypalInput(e.target.value)}
          placeholder="your@paypal.com"
          className="w-full px-4 py-2.5 bg-dark-800 border border-neon-purple/40 rounded-lg text-white placeholder-gray-500 focus:border-neon-cyan focus:outline-none focus:ring-2 focus:ring-neon-cyan/30 transition-all font-mono text-sm"
        />
      </div>

      <div>
        <label className="block text-sm font-mono text-neon-cyan mb-2">
          🪙 Solana Wallet
        </label>
        <input
          type="text"
          value={solanaInput}
          onChange={(e) => setSolanaInput(e.target.value)}
          placeholder="Wallet address..."
          className="w-full px-4 py-2.5 bg-dark-800 border border-neon-purple/40 rounded-lg text-white placeholder-gray-500 focus:border-neon-cyan focus:outline-none focus:ring-2 focus:ring-neon-cyan/30 transition-all font-mono text-xs"
        />
      </div>

      <div>
        <label className="block text-sm font-mono text-neon-cyan mb-2">
          🎯 Goal Amount (USD)
        </label>
        <div className="relative">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-neon-green font-bold">$</span>
          <input
            type="number"
            value={goalInput}
            onChange={(e) => setGoalInput(e.target.value)}
            placeholder="1000"
            className="w-full pl-8 pr-4 py-2.5 bg-dark-800 border border-neon-purple/40 rounded-lg text-white placeholder-gray-500 focus:border-neon-cyan focus:outline-none focus:ring-2 focus:ring-neon-cyan/30 transition-all font-mono"
          />
        </div>
      </div>

      <button className="w-full py-3 bg-gradient-to-r from-neon-purple to-neon-pink text-white font-bold rounded-lg hover:shadow-neon-purple transition-all">
        💾 Save Configuration
      </button>
    </div>
  )
}