import Link from 'next/link'
import { getAllProducts } from '@/lib/db'

export const dynamic = 'force-dynamic'

const quickLinks = [
  { label: 'Startpagina bewerken', desc: 'Tekst en inhoud van de homepage', href: '/admin/content', icon: '◎' },
  { label: 'Producten bewerken', desc: 'Alle 9 productpagina\'s beheren', href: '/admin/producten', icon: '◈' },
  { label: 'Configurator', desc: 'Klantentool — bekijk op de website', href: '/configurator', icon: '⚙', external: true },
]

export default function AdminDashboard() {
  const products = getAllProducts()
  const productCount = Object.keys(products).length

  return (
    <div>
      <h1 className="text-3xl font-bold text-white mb-2">Dashboard</h1>
      <p className="text-white/40 mb-10">Welkom terug. Wat wilt u vandaag beheren?</p>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-10">
        {[
          { label: 'Productpagina\'s', value: productCount },
          { label: 'Bewerkbare secties', value: '2' },
          { label: 'Status website', value: 'Live' },
        ].map((s) => (
          <div key={s.label} className="border border-white/5 p-6">
            <div className="text-3xl font-bold text-gold mb-1">{s.value}</div>
            <div className="text-white/40 text-sm">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Quick links */}
      <h2 className="text-white/40 text-xs uppercase tracking-widest mb-4">Snelle toegang</h2>
      <div className="grid grid-cols-1 gap-3 mb-10">
        {quickLinks.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            target={item.external ? '_blank' : undefined}
            className="flex items-center gap-5 border border-white/5 p-6 hover:border-gold/30 hover:bg-gold/5 transition-all duration-200 group"
          >
            <div className="w-12 h-12 border border-gold/30 flex items-center justify-center text-gold text-xl group-hover:bg-gold group-hover:text-dark transition-all duration-200">
              {item.icon}
            </div>
            <div>
              <div className="text-white font-semibold group-hover:text-gold transition-colors">{item.label}</div>
              <div className="text-white/40 text-sm">{item.desc}</div>
            </div>
            <span className="ml-auto text-white/20 group-hover:text-gold transition-colors">→</span>
          </Link>
        ))}
      </div>

      {/* Product list overview */}
      <h2 className="text-white/40 text-xs uppercase tracking-widest mb-4">Alle producten</h2>
      <div className="grid grid-cols-3 gap-3">
        {Object.values(products).map((p) => (
          <Link
            key={p.slug}
            href={`/admin/producten/${p.slug}`}
            className="border border-white/5 p-5 hover:border-gold/30 transition-all duration-200 group"
          >
            <div className="text-white font-semibold group-hover:text-gold transition-colors mb-1">{p.name}</div>
            <div className="text-gold text-sm">{p.price}</div>
          </Link>
        ))}
      </div>
    </div>
  )
}
