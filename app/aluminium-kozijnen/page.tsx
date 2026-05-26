import type { Metadata } from 'next'
import ProductPageTemplate from '@/components/ProductPageTemplate'
import { getProduct } from '@/lib/db'

export const dynamic = 'force-dynamic'

export async function generateMetadata(): Promise<Metadata> {
  const p = await getProduct('aluminium-kozijnen')
  return { title: p?.seoTitle, description: p?.seoDescription }
}

export default async function AluminiumKozijnenPage() {
  const p = await getProduct('aluminium-kozijnen')
  if (!p) return null
  return <ProductPageTemplate product={p} />
}
