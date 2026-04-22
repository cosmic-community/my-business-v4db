import Link from 'next/link'
import { getInformationPages } from '@/lib/cosmic'

export const metadata = {
  title: 'Information - AutoPilot',
}

export default async function InformationIndexPage() {
  const pages = await getInformationPages()

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">📄 Information</h1>
      <p className="text-gray-400 mb-8">Learn more about AutoPilot</p>

      {pages.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {pages.map((page) => (
            <Link
              key={page.id}
              href={`/pages/${page.slug}`}
              className="glass-card rounded-2xl p-6 hover:border-neon-cyan hover:shadow-neon-cyan transition-all duration-300 group"
            >
              {page.metadata?.featured_image && (
                <img
                  src={`${page.metadata.featured_image.imgix_url}?w=800&h=400&fit=crop&auto=format,compress`}
                  alt={page.title}
                  className="w-full h-40 object-cover rounded-xl mb-4"
                />
              )}
              <h2 className="text-xl font-bold mb-2 group-hover:text-neon-cyan transition-colors">
                {page.metadata?.page_title || page.title}
              </h2>
              <p className="text-neon-purple text-sm">Read more →</p>
            </Link>
          ))}
        </div>
      ) : (
        <div className="glass-card rounded-2xl p-12 text-center">
          <p className="text-gray-400">No information pages available.</p>
        </div>
      )}
    </div>
  )
}