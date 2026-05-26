import type { Metadata } from 'next'
import HomeContent from '@/components/HomeContent'
import { getHomeContent, getProductList } from '@/lib/db'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'AH/Systems — Luxe Veranda\'s, Pergola\'s & Buitenruimtes op Maat',
  description:
    'AH/Systems transformeert uw buitenleven met op maat gemaakte veranda\'s, pergola\'s, tuinkamers en glazen schuifwanden. Ontdek ons complete assortiment.',
}

export default function HomePage() {
  const homeData = getHomeContent()
  const products = getProductList()
  return <HomeContent homeData={homeData} products={products} />
}
