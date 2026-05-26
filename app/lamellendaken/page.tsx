import type { Metadata } from 'next'
import ProductPageTemplate from '@/components/ProductPageTemplate'
import { getProduct } from '@/lib/db'

export const dynamic = 'force-dynamic'

export async function generateMetadata(): Promise<Metadata> {
  const p = await getProduct('lamellendaken')
  return { title: p?.seoTitle, description: p?.seoDescription }
}

export default async function LamellenPage() {
  const p = await getProduct('lamellendaken')
  if (!p) return null
  return <ProductPageTemplate product={p} />
}
