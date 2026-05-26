'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { signOut } from 'next-auth/react'

const navItems = [
  { label: 'Dashboard', href: '/admin', icon: '▣' },
  { label: 'Producten', href: '/admin/producten', icon: '◈' },
  { label: 'Startpagina', href: '/admin/content', icon: '◎' },
  { label: 'Bekijk Website', href: '/', icon: '↗', external: true },
]

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()

  if (pathname === '/admin/login') {
    return <>{children}</>
  }

  return (
    <div className="min-h-screen bg-[#0f0f0f] flex">
      {/* Sidebar */}
      <aside className="w-64 bg-dark border-r border-white/5 flex flex-col shrink-0">
        {/* Logo */}
        <div className="px-6 py-6 border-b border-white/5">
          <div className="text-xl font-bold text-white">
            AH<span className="text-gold">/</span>Systems
          </div>
          <div className="text-xs text-white/30 mt-1 uppercase tracking-widest">Beheerportaal</div>
        </div>

        {/* Nav */}
        <nav className="flex-1 p-4 space-y-1">
          {navItems.map((item) => {
            const active = item.href === '/admin'
              ? pathname === '/admin'
              : pathname.startsWith(item.href)
            return (
              <Link
                key={item.href}
                href={item.href}
                target={item.external ? '_blank' : undefined}
                className={`flex items-center gap-3 px-4 py-3 text-sm transition-all duration-200 ${
                  active
                    ? 'bg-gold/10 text-gold border-l-2 border-gold'
                    : 'text-white/50 hover:text-white hover:bg-white/5 border-l-2 border-transparent'
                }`}
              >
                <span className="text-base">{item.icon}</span>
                {item.label}
                {item.external && <span className="ml-auto text-xs opacity-40">↗</span>}
              </Link>
            )
          })}
        </nav>

        {/* Sign out */}
        <div className="p-4 border-t border-white/5">
          <button
            onClick={() => signOut({ callbackUrl: '/admin/login' })}
            className="w-full flex items-center gap-3 px-4 py-3 text-sm text-white/40 hover:text-red-400 hover:bg-red-500/5 transition-all duration-200"
          >
            <span>⏻</span>
            Uitloggen
          </button>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col min-h-screen">
        <header className="h-16 border-b border-white/5 flex items-center px-8">
          <p className="text-white/30 text-sm">
            Ingelogd als <span className="text-gold">simomore233@gmail.com</span>
          </p>
        </header>
        <main className="flex-1 p-8 overflow-auto">{children}</main>
      </div>
    </div>
  )
}
