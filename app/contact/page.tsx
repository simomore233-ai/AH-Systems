import type { Metadata } from 'next'
import ContactContent from '@/components/ContactContent'

export const metadata: Metadata = {
  title: 'Contact | AH/Systems — Offerte Aanvragen',
  description:
    'Neem contact op met AH/Systems voor een vrijblijvende offerte of adviesgesprek. Telefoon, e-mail, WhatsApp of contactformulier — wij reageren binnen 24 uur.',
}

export default function ContactPage() {
  return <ContactContent />
}
