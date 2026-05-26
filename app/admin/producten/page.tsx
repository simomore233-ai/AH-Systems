import Link from 'next/link'
import Image from 'next/image'
import { getAllProducts } from '@/lib/db'

export const dynamic = 'force-dynamic'

export default function AdminProductenPage() {
  const products = getAllProducts()

  return (
    <div>
      <h1 className="text-3xl font-bold text-white mb-2">Producten</h1>
      <p className="text-white/40 mb-8">Klik op een product om de inhoud te bewerken</p>

      <div className="grid grid-cols-1 gap-3">
        {Object.values(products).map((p) => (
          <Link
            key={p.slug}
            href={`/admin/producten/${p.slug}`}
            className="flex items-center gap-6 border border-white/5 p-5 hover:border-gold/40 transition-all duration-200 group"
          >
            <div className="w-16 h-16 relative shrink-0 overflow-hidden">
              <Image
                src={p.gallery[0] ?? p.heroImage}
                alt={p.name}
                fill
                className="object-cover"
                sizes="64px"
              />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-white font-bold group-hover:text-gold transition-colors">{p.name}</div>
              <div className="text-gold text-sm">{p.price}</div>
              <div className="text-white/30 text-xs mt-1 truncate">{p.tagline}</div>
            </div>
            <div className="text-white/20 group-hover:text-gold transition-colors shrink-0">
              Bewerken →
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
