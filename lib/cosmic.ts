import { createBucketClient } from '@cosmicjs/sdk'
import type { Settings, Transaction, InformationPage, Testimonial } from '@/types'

export const cosmic = createBucketClient({
  bucketSlug: process.env.COSMIC_BUCKET_SLUG as string,
  readKey: process.env.COSMIC_READ_KEY as string,
  writeKey: process.env.COSMIC_WRITE_KEY as string,
})

function hasStatus(error: unknown): error is { status: number } {
  return typeof error === 'object' && error !== null && 'status' in error
}

export function getMetafieldValue(field: unknown): string {
  if (field === null || field === undefined) return ''
  if (typeof field === 'string') return field
  if (typeof field === 'number' || typeof field === 'boolean') return String(field)
  if (typeof field === 'object' && field !== null && 'value' in field) {
    return String((field as { value: unknown }).value)
  }
  if (typeof field === 'object' && field !== null && 'key' in field) {
    return String((field as { key: unknown }).key)
  }
  return ''
}

export async function getSettings(): Promise<Settings | null> {
  try {
    const response = await cosmic.objects
      .find({ type: 'settings' })
      .props(['id', 'slug', 'title', 'metadata'])
      .depth(1)
    const objects = response.objects as Settings[]
    return objects[0] || null
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return null
    throw error
  }
}

export async function getTransactions(): Promise<Transaction[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'transactions' })
      .props(['id', 'slug', 'title', 'metadata'])
      .depth(1)
    const transactions = response.objects as Transaction[]
    return transactions.sort((a, b) => {
      const dateA = new Date(a.metadata?.transaction_date || '').getTime()
      const dateB = new Date(b.metadata?.transaction_date || '').getTime()
      return dateB - dateA
    })
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return []
    throw error
  }
}

export async function getInformationPages(): Promise<InformationPage[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'information-pages' })
      .props(['id', 'slug', 'title', 'metadata'])
      .depth(1)
    return response.objects as InformationPage[]
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return []
    throw error
  }
}

export async function getInformationPage(slug: string): Promise<InformationPage | null> {
  try {
    const response = await cosmic.objects
      .findOne({ type: 'information-pages', slug })
      .props(['id', 'slug', 'title', 'metadata'])
      .depth(1)
    return response.object as InformationPage
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return null
    throw error
  }
}

export async function getTestimonials(): Promise<Testimonial[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'testimonials' })
      .props(['id', 'slug', 'title', 'metadata'])
      .depth(1)
    return response.objects as Testimonial[]
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return []
    throw error
  }
}