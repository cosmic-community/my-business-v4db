import { getTransactions } from '@/lib/cosmic'
import TransactionList from '@/components/TransactionList'

export const metadata = {
  title: 'Transactions - AutoPilot',
}

export default async function TransactionsPage() {
  const transactions = await getTransactions()

  const totalAmount = transactions.reduce((sum, t) => sum + (t.metadata?.amount || 0), 0)

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">💰 All Transactions</h1>
      <p className="text-gray-400 mb-8">
        Total harvested: <span className="text-neon-green font-bold">${totalAmount.toFixed(2)}</span>
        {' • '}
        <span className="text-neon-cyan">{transactions.length} transactions</span>
      </p>
      <TransactionList transactions={transactions} />
    </div>
  )
}