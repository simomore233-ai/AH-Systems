'use client'

import { useState } from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import AnimatedSection from './AnimatedSection'

export default function ContactContent() {
  const [formState, setFormState] = useState({
    naam: '',
    email: '',
    telefoon: '',
    product: '',
    bericht: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormState((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="relative h-[60vh] flex items-end pb-20 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1613545325278-f24b0cae1224?w=1920&h=900&fit=crop&q=85"
            alt="Contact AH/Systems"
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-dark/80 via-dark/40 to-transparent" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="text-gold text-sm font-semibold uppercase tracking-widest block mb-4">
              AH/Systems
            </span>
            <h1 className="text-6xl md:text-8xl font-bold text-white leading-none">Contact</h1>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="max-w-7xl mx-auto px-6 py-24 md:py-36">
        <div className="grid md:grid-cols-2 gap-16 lg:gap-28">
          {/* Left: Info */}
          <AnimatedSection direction="left">
            <span className="text-gold text-sm font-semibold uppercase tracking-widest">
              Neem contact op
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-dark mt-4 mb-10 leading-tight">
              Wij helpen u<br />graag verder
            </h2>

            <div className="space-y-8">
              {[
                {
                  icon: (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  ),
                  label: 'Telefoon',
                  value: '+31 6 12 34 56 78',
                  href: 'tel:+31612345678',
                },
                {
                  icon: (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  ),
                  label: 'E-mail',
                  value: 'info@ah-systems.nl',
                  href: 'mailto:info@ah-systems.nl',
                },
                {
                  icon: (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  ),
                  label: 'Adres',
                  value: 'Voorbeeldstraat 42, 1234 AB Amsterdam',
                  href: 'https://maps.google.com',
                },
              ].map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith('https') ? '_blank' : undefined}
                  rel={item.href.startsWith('https') ? 'noopener noreferrer' : undefined}
                  className="flex items-start gap-5 group"
                >
                  <div className="w-12 h-12 border border-gold/30 flex items-center justify-center text-gold shrink-0 group-hover:bg-gold group-hover:text-dark transition-all duration-300">
                    {item.icon}
                  </div>
                  <div>
                    <div className="text-xs text-dark/40 uppercase tracking-widest mb-1">{item.label}</div>
                    <div className="text-dark font-medium group-hover:text-gold transition-colors">
                      {item.value}
                    </div>
                  </div>
                </a>
              ))}
            </div>

            {/* WhatsApp CTA */}
            <div className="mt-12 p-8 border border-gold/20 bg-dark">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-10 h-10 bg-gold flex items-center justify-center">
                  <svg className="w-5 h-5 text-dark" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                </div>
                <div>
                  <div className="text-white font-bold">Direct via WhatsApp</div>
                  <div className="text-white/40 text-sm">Reactie binnen 2 uur op werkdagen</div>
                </div>
              </div>
              <a
                href="https://wa.me/31612345678"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full py-4 bg-gold text-dark font-bold text-center hover:bg-white transition-all duration-300"
              >
                Start WhatsApp Chat
              </a>
            </div>

            {/* Opening hours */}
            <div className="mt-8">
              <h3 className="text-dark font-bold mb-4">Openingstijden</h3>
              <div className="space-y-2 text-dark/60 text-sm">
                <div className="flex justify-between">
                  <span>Maandag – Vrijdag</span>
                  <span>08:00 – 17:00</span>
                </div>
                <div className="flex justify-between">
                  <span>Zaterdag</span>
                  <span>09:00 – 13:00</span>
                </div>
                <div className="flex justify-between">
                  <span>Zondag</span>
                  <span>Gesloten</span>
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* Right: Form */}
          <AnimatedSection direction="right" delay={0.15}>
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="h-full flex flex-col items-center justify-center text-center py-20 border border-gold"
              >
                <div className="w-16 h-16 bg-gold flex items-center justify-center mb-6">
                  <svg className="w-8 h-8 text-dark" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-3xl font-bold text-dark mb-4">Bedankt!</h3>
                <p className="text-dark/60 max-w-sm">
                  Uw bericht is ontvangen. Een van onze adviseurs neemt binnen 24 uur contact met u op.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-xs uppercase tracking-widest text-dark/50 mb-2">
                    Naam *
                  </label>
                  <input
                    type="text"
                    name="naam"
                    required
                    value={formState.naam}
                    onChange={handleChange}
                    className="w-full border border-dark/20 px-5 py-4 text-dark focus:outline-none focus:border-gold transition-colors bg-transparent placeholder:text-dark/30"
                    placeholder="Uw volledige naam"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-widest text-dark/50 mb-2">
                    E-mailadres *
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formState.email}
                    onChange={handleChange}
                    className="w-full border border-dark/20 px-5 py-4 text-dark focus:outline-none focus:border-gold transition-colors bg-transparent placeholder:text-dark/30"
                    placeholder="uw@email.nl"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-widest text-dark/50 mb-2">
                    Telefoonnummer
                  </label>
                  <input
                    type="tel"
                    name="telefoon"
                    value={formState.telefoon}
                    onChange={handleChange}
                    className="w-full border border-dark/20 px-5 py-4 text-dark focus:outline-none focus:border-gold transition-colors bg-transparent placeholder:text-dark/30"
                    placeholder="+31 6 00 00 00 00"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-widest text-dark/50 mb-2">
                    Product interesse
                  </label>
                  <select
                    name="product"
                    value={formState.product}
                    onChange={handleChange}
                    className="w-full border border-dark/20 px-5 py-4 text-dark focus:outline-none focus:border-gold transition-colors bg-white appearance-none"
                  >
                    <option value="">Selecteer een product</option>
                    <option>Veranda&apos;s</option>
                    <option>Tuinkamer</option>
                    <option>Pergola&apos;s</option>
                    <option>Lamellendaken</option>
                    <option>Zonwering</option>
                    <option>Binnendeuren</option>
                    <option>Aluminium Kozijnen</option>
                    <option>Glazen Schuifwanden</option>
                    <option>Carport</option>
                    <option>Overig / Niet zeker</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-widest text-dark/50 mb-2">
                    Bericht *
                  </label>
                  <textarea
                    name="bericht"
                    required
                    rows={5}
                    value={formState.bericht}
                    onChange={handleChange}
                    className="w-full border border-dark/20 px-5 py-4 text-dark focus:outline-none focus:border-gold transition-colors bg-transparent resize-none placeholder:text-dark/30"
                    placeholder="Beschrijf uw project of stel uw vraag..."
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-5 bg-dark text-white font-bold text-lg hover:bg-gold hover:text-dark transition-all duration-300 group flex items-center justify-center gap-3"
                >
                  Verstuur Aanvraag
                  <svg
                    className="w-5 h-5 transition-transform group-hover:translate-x-1"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </button>
                <p className="text-dark/30 text-xs text-center">
                  Vrijblijvend en kosteloos. Wij reageren binnen 24 uur.
                </p>
              </form>
            )}
          </AnimatedSection>
        </div>
      </section>
    </div>
  )
}
