import { getTestimonials } from '@/lib/cosmic'
import TestimonialGrid from '@/components/TestimonialGrid'

export const metadata = {
  title: 'Testimonials - AutoPilot',
}

export default async function TestimonialsPage() {
  const testimonials = await getTestimonials()

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">🗣️ Testimonials</h1>
      <p className="text-gray-400 mb-8">What our users say about AutoPilot</p>
      {testimonials.length > 0 ? (
        <TestimonialGrid testimonials={testimonials} />
      ) : (
        <div className="glass-card rounded-2xl p-12 text-center">
          <p className="text-gray-400">No testimonials yet.</p>
        </div>
      )}
    </div>
  )
}