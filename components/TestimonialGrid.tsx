import type { Testimonial } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

export default function TestimonialGrid({ testimonials }: { testimonials: Testimonial[] }) {
  if (!testimonials || testimonials.length === 0) {
    return null
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {testimonials.map((testimonial) => {
        const name = getMetafieldValue(testimonial.metadata?.customer_name)
        const quote = getMetafieldValue(testimonial.metadata?.quote)
        const rating = testimonial.metadata?.rating || 0
        const avatar = testimonial.metadata?.avatar

        return (
          <div
            key={testimonial.id}
            className="glass-card rounded-2xl p-6 hover:border-neon-cyan hover:shadow-neon-cyan transition-all duration-300"
          >
            <div className="flex items-center gap-4 mb-4">
              {avatar && (
                <img
                  src={`${avatar.imgix_url}?w=120&h=120&fit=crop&auto=format,compress`}
                  alt={name}
                  width={60}
                  height={60}
                  className="w-14 h-14 rounded-full border-2 border-neon-purple"
                />
              )}
              <div>
                <h3 className="font-bold text-white">{name}</h3>
                <div className="flex gap-0.5">
                  {Array.from({ length: 5 }, (_, i) => (
                    <span key={i} className={i < rating ? 'text-neon-green' : 'text-gray-700'}>
                      ★
                    </span>
                  ))}
                </div>
              </div>
            </div>
            <p className="text-gray-300 italic leading-relaxed">"{quote}"</p>
          </div>
        )
      })}
    </div>
  )
}