import type { Metadata } from 'next'
import ProductPageTemplate from '@/components/ProductPageTemplate'
import { getProduct } from '@/lib/db'

export const dynamic = 'force-dynamic'

export async function generateMetadata(): Promise<Metadata> {
  const p = await getProduct('tuinkamer')
  return { title: p?.seoTitle, description: p?.seoDescription }
}

export default async function TuinkamerPage() {
  const p = await getProduct('tuinkamer')
  if (!p) return null
  return <ProductPageTemplate product={p} />
}
