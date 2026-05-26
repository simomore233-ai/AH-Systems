import type { Metadata } from 'next'
import OverOnsContent from '@/components/OverOnsContent'

export const metadata: Metadata = {
  title: 'Over AH/Systems — Ons Verhaal & Vakmanschap',
  description:
    'Leer AH/Systems kennen. Meer dan 15 jaar vakmanschap in veranda\'s, pergola\'s en buitenruimtes. Ontdek ons team, onze waarden en onze werkwijze.',
}

export default function OverOnsPage() {
  return <OverOnsContent />
}
