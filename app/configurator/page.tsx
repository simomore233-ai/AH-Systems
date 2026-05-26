import type { Metadata } from 'next'
import ConfiguratorContent from '@/components/ConfiguratorContent'

export const metadata: Metadata = {
  title: 'Productconfigurator | AH/Systems — Bereken uw prijs',
  description:
    'Voer uw afmetingen in en ontvang direct een indicatieve prijsopgave voor uw veranda, pergola of tuinkamer. Inclusief vergelijkbare producten.',
}

export default function ConfiguratorPage() {
  return <ConfiguratorContent />
}
