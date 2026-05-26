import type { Metadata } from 'next'
import { Poppins } from 'next/font/google'
import './globals.css'
import SiteShell from '@/components/SiteShell'
import CursorEffect from '@/components/CursorEffect'
import WhatsAppButton from '@/components/WhatsAppButton'
import AdminSessionProvider from '@/components/AdminSessionProvider'

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800', '900'],
  variable: '--font-poppins',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'AH/Systems — Luxe Veranda\'s, Pergola\'s & Buitenruimtes op Maat',
  description:
    'AH/Systems ontwerpt en plaatst luxe veranda\'s, pergola\'s, tuinkamers en glazen schuifwanden op maat. Vraag vandaag uw vrijblijvende offerte aan.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="nl" className={poppins.variable}>
      <body className="font-poppins bg-white text-dark antialiased">
        <AdminSessionProvider>
          <CursorEffect />
          <SiteShell>{children}</SiteShell>
          <WhatsAppButton />
        </AdminSessionProvider>
      </body>
    </html>
  )
}
