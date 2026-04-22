import type { Transaction } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

export default function TransactionList({ transactions }: { transactions: Transaction[] }) {
  if (!transactions || transactions.length === 0) {
    return (
      <div className="glass-card rounded-2xl p-12 text-center">
        <p className="text-gray-400">No transactions yet. Press <span className="text-neon-green font-bold">GO!</span> to start harvesting.</p>
      </div>
    )
  }

  const getStatusColor = (status: string) => {
    const s = status.toLowerCase()
    if (s.includes('complet') || s.includes('success')) return 'text-neon-green border-neon-green/50 bg-neon-green/10'
    if (s.includes('pend')) return 'text-yellow-400 border-yellow-400/50 bg-yellow-400/10'
    if (s.includes('fail')) return 'text-red-400 border-red-400/50 bg-red-400/10'
    return 'text-gray-400 border-gray-500/50 bg-gray-500/10'
  }

  return (
    <div className="glass-card rounded-2xl overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-dark-800/50 border-b border-neon-purple/30">
            <tr>
              <th className="text-left p-4 text-xs font-mono text-neon-cyan uppercase">Amount</th>
              <th className="text-left p-4 text-xs font-mono text-neon-cyan uppercase hidden md:table-cell">Source</th>
              <th className="text-left p-4 text-xs font-mono text-neon-cyan uppercase">Method</th>
              <th className="text-left p-4 text-xs font-mono text-neon-cyan uppercase">Status</th>
              <th className="text-left p-4 text-xs font-mono text-neon-cyan uppercase hidden sm:table-cell">Date</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((tx) => {
              const amount = tx.metadata?.amount || 0
              const source = getMetafieldValue(tx.metadata?.source_url)
              const method = getMetafieldValue(tx.metadata?.payment_method)
              const status = getMetafieldValue(tx.metadata?.transaction_status)
              const date = getMetafieldValue(tx.metadata?.transaction_date)

              return (
                <tr key={tx.id} className="border-b border-neon-purple/10 hover:bg-neon-purple/5 transition-colors">
                  <td className="p-4">
                    <span className="text-neon-green font-bold font-mono">
                      +${amount.toFixed(4)}
                    </span>
                  </td>
                  <td className="p-4 text-sm text-gray-400 max-w-[200px] truncate hidden md:table-cell">
                    {source || '—'}
                  </td>
                  <td className="p-4 text-sm text-gray-300">
                    {method || '—'}
                  </td>
                  <td className="p-4">
                    {status && (
                      <span className={`inline-block px-2 py-1 text-xs font-mono font-bold rounded border ${getStatusColor(status)}`}>
                        {status.toUpperCase()}
                      </span>
                    )}
                  </td>
                  <td className="p-4 text-sm text-gray-400 hidden sm:table-cell">
                    {date ? new Date(date).toLocaleDateString() : '—'}
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}