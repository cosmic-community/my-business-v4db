// app/pages/[slug]/page.tsx
import { notFound } from 'next/navigation'
import { getInformationPage } from '@/lib/cosmic'
import { getMetafieldValue } from '@/lib/cosmic'

export default async function InformationPageDetail({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const page = await getInformationPage(slug)

  if (!page) {
    notFound()
  }

  const title = getMetafieldValue(page.metadata?.page_title) || page.title
  const content = getMetafieldValue(page.metadata?.content)

  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      {page.metadata?.featured_image && (
        <img
          src={`${page.metadata.featured_image.imgix_url}?w=1600&h=800&fit=crop&auto=format,compress`}
          alt={title}
          className="w-full h-64 md:h-96 object-cover rounded-2xl mb-8 neon-border"
        />
      )}
      <h1 className="text-4xl md:text-5xl font-bold mb-6 gradient-text">{title}</h1>
      <div
        className="prose prose-invert max-w-none text-gray-300 leading-relaxed"
        dangerouslySetInnerHTML={{ __html: content }}
      />
    </div>
  )
}