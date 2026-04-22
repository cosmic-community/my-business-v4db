import { getSettings, getTransactions, getTestimonials } from '@/lib/cosmic'
import HeroSection from '@/components/HeroSection'
import GoButton from '@/components/GoButton'
import ProgressTracker from '@/components/ProgressTracker'
import WalletConfig from '@/components/WalletConfig'
import TransactionList from '@/components/TransactionList'
import TestimonialGrid from '@/components/TestimonialGrid'

export default async function HomePage() {
  const [settings, transactions, testimonials] = await Promise.all([
    getSettings(),
    getTransactions(),
    getTestimonials(),
  ])

  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <HeroSection />

      <div className="mt-12 flex flex-col items-center">
        <GoButton status={settings?.metadata?.status} />
      </div>

      <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <ProgressTracker
            current={settings?.metadata?.current_progress || 0}
            goal={settings?.metadata?.goal_amount || 1000}
            status={settings?.metadata?.status}
            lastRun={settings?.metadata?.last_run}
          />
        </div>
        <div>
          <WalletConfig
            paypal={settings?.metadata?.paypal_account || ''}
            solana={settings?.metadata?.solana_wallet || ''}
            goal={settings?.metadata?.goal_amount || 0}
          />
        </div>
      </div>

      <div className="mt-16">
        <h2 className="text-3xl md:text-4xl font-bold mb-8 gradient-text">💰 Recent Harvests</h2>
        <TransactionList transactions={transactions.slice(0, 10)} />
      </div>

      {testimonials.length > 0 && (
        <div className="mt-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-8 gradient-text">🗣️ What Users Say</h2>
          <TestimonialGrid testimonials={testimonials} />
        </div>
      )}
    </div>
  )
}