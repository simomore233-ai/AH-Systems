import type { Metadata } from 'next'
import ProductPageTemplate from '@/components/ProductPageTemplate'
import { getProduct } from '@/lib/db'

export const dynamic = 'force-dynamic'

export async function generateMetadata(): Promise<Metadata> {
  const p = await getProduct('pergolas')
  return { title: p?.seoTitle, description: p?.seoDescription }
}

export default async function PergolasPage() {
  const p = await getProduct('pergolas')
  if (!p) return null
  return <ProductPageTemplate product={p} />
}
