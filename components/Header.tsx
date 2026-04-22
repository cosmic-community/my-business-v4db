import Link from 'next/link'

export default function Header() {
  return (
    <header className="sticky top-0 z-40 backdrop-blur-lg bg-dark-900/70 border-b border-neon-purple/30">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-neon-cyan via-neon-purple to-neon-pink flex items-center justify-center text-xl font-black shadow-neon-purple group-hover:scale-110 transition-transform">
            🚀
          </div>
          <span className="text-xl md:text-2xl font-black gradient-text">AutoPilot</span>
        </Link>

        <nav className="flex items-center gap-1 md:gap-4">
          <Link href="/" className="px-3 py-2 text-sm md:text-base text-gray-300 hover:text-neon-cyan transition-colors">
            Dashboard
          </Link>
          <Link href="/transactions" className="px-3 py-2 text-sm md:text-base text-gray-300 hover:text-neon-cyan transition-colors">
            Transactions
          </Link>
          <Link href="/testimonials" className="px-3 py-2 text-sm md:text-base text-gray-300 hover:text-neon-cyan transition-colors hidden sm:block">
            Reviews
          </Link>
          <Link href="/pages" className="px-3 py-2 text-sm md:text-base text-gray-300 hover:text-neon-cyan transition-colors hidden sm:block">
            Info
          </Link>
        </nav>
      </div>
    </header>
  )
}