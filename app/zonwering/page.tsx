import type { Metadata } from 'next'
import ProductPageTemplate from '@/components/ProductPageTemplate'
import { getProduct } from '@/lib/db'

export const dynamic = 'force-dynamic'

export async function generateMetadata(): Promise<Metadata> {
  const p = await getProduct('zonwering')
  return { title: p?.seoTitle, description: p?.seoDescription }
}

export default async function ZonweringPage() {
  const p = await getProduct('zonwering')
  if (!p) return null
  return <ProductPageTemplate product={p} />
}
