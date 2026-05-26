import type { Metadata } from 'next'
import ProductPageTemplate from '@/components/ProductPageTemplate'
import { getProduct } from '@/lib/db'

export const dynamic = 'force-dynamic'

export async function generateMetadata(): Promise<Metadata> {
  const p = await getProduct('binnendeuren')
  return { title: p?.seoTitle, description: p?.seoDescription }
}

export default async function BinnendeurenPage() {
  const p = await getProduct('binnendeuren')
  if (!p) return null
  return <ProductPageTemplate product={p} />
}
