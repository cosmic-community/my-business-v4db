export default function HeroSection() {
  return (
    <section className="text-center py-8 md:py-12">
      <div className="inline-block mb-4 px-4 py-1.5 rounded-full bg-neon-purple/10 border border-neon-purple/40 text-neon-purple text-xs font-mono">
        ⚡ AI-POWERED MICROPAYMENT HARVESTER
      </div>
      <h1 className="text-5xl md:text-7xl lg:text-8xl font-black mb-6 gradient-text leading-tight">
        One Button.<br />Infinite Income.
      </h1>
      <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto">
        An AI that scours the entire web at lightning speed, collecting micropayments
        and depositing them into your PayPal or Solana wallet — until your goal is reached.
      </p>
    </section>
  )
}