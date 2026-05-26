'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import AnimatedSection, { StaggerContainer, StaggerItem, ImageReveal } from './AnimatedSection'

const teamMembers = [
  {
    name: 'Ahmed Hassan',
    role: 'Oprichter & Directeur',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=500&fit=crop&q=80',
  },
  {
    name: 'Fatima El Amrani',
    role: 'Hoofd Ontwerp & Advies',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=500&fit=crop&q=80',
  },
  {
    name: 'Jan de Vries',
    role: 'Hoofd Montage',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=500&fit=crop&q=80',
  },
]

const values = [
  {
    num: '01',
    title: 'Kwaliteit Boven Alles',
    desc: 'Wij gebruiken uitsluitend premium materialen van Europese leveranciers. Geen compromissen in constructie, afwerking of beglazing.',
  },
  {
    num: '02',
    title: 'Eerlijk & Transparant',
    desc: 'Heldere offertes zonder verborgen kosten. Wat wij afspreken, voeren wij uit — op tijd en zoals beloofd.',
  },
  {
    num: '03',
    title: 'Persoonlijk Maatwerk',
    desc: 'Geen standaard oplossingen. Elk project is uniek en wordt volledig afgestemd op uw woning, smaak en budget.',
  },
  {
    num: '04',
    title: 'Service Na Oplevering',
    desc: 'Onze relatie stopt niet bij de oplevering. Wij staan klaar voor onderhoud, vragen of aanpassingen — ook jaren later.',
  },
]

export default function OverOnsContent() {
  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="relative h-[80vh] flex items-end pb-24 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1920&h=1080&fit=crop&q=85"
            alt="AH/Systems werkplaats"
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
            <h1 className="text-6xl md:text-8xl font-bold text-white leading-none">
              Over Ons
            </h1>
          </motion.div>
        </div>
      </section>

      {/* Intro */}
      <section className="max-w-7xl mx-auto px-6 py-24 md:py-36">
        <div className="grid md:grid-cols-2 gap-16 lg:gap-28 items-center">
          <AnimatedSection direction="left">
            <span className="text-gold text-sm font-semibold uppercase tracking-widest">
              01 — Ons Verhaal
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-dark mt-4 mb-8 leading-tight">
              Gebouwd op<br />passie voor vakmanschap
            </h2>
            <p className="text-dark/60 text-lg leading-relaxed mb-6">
              AH/Systems werd opgericht vanuit een eenvoudige overtuiging: elke woning verdient een
              buitenruimte van topkwaliteit. Wat begon als een klein familiebedrijf in Amsterdam is
              uitgegroeid tot een van de meest vertrouwde namen in de sector.
            </p>
            <p className="text-dark/60 text-lg leading-relaxed mb-6">
              In ruim 15 jaar hebben wij meer dan 1.200 projecten gerealiseerd — van een eenvoudige
              veranda voor een rijwoning tot een complete tuinkamer voor een villa. Elk project
              behandelen wij met dezelfde zorgvuldigheid en persoonlijke aandacht.
            </p>
            <p className="text-dark/60 text-lg leading-relaxed">
              Ons team van ervaren adviseurs, ontwerpers en monteurs zorgt ervoor dat uw project van
              begin tot eind in goede handen is. Geen loze beloften, maar concreet resultaat.
            </p>
          </AnimatedSection>

          <AnimatedSection direction="right" delay={0.15}>
            <ImageReveal className="aspect-[4/5] relative w-full">
              <Image
                src="https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=900&h=1100&fit=crop&q=85"
                alt="AH/Systems vakmanschap"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </ImageReveal>
          </AnimatedSection>
        </div>
      </section>

      {/* Stats */}
      <div className="bg-dark py-16">
        <div className="max-w-7xl mx-auto px-6">
          <StaggerContainer className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center" staggerDelay={0.1}>
            {[
              { n: '1200+', l: 'Projecten' },
              { n: '15+', l: 'Jaar Ervaring' },
              { n: '98%', l: 'Klanttevredenheid' },
              { n: '10jr', l: 'Garantie' },
            ].map((s) => (
              <StaggerItem key={s.l}>
                <div className="text-4xl font-bold text-gold mb-2">{s.n}</div>
                <div className="text-white/50 text-sm">{s.l}</div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </div>

      {/* Values */}
      <section className="max-w-7xl mx-auto px-6 py-24 md:py-36">
        <AnimatedSection className="mb-16">
          <span className="text-gold text-sm font-semibold uppercase tracking-widest">
            02 — Onze Waarden
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-dark mt-4 leading-tight">
            Waar wij voor staan
          </h2>
        </AnimatedSection>

        <StaggerContainer className="grid md:grid-cols-2 gap-8" staggerDelay={0.1}>
          {values.map((v) => (
            <StaggerItem key={v.num}>
              <div className="border border-dark/10 p-10 hover:border-gold transition-all duration-300 group">
                <div className="text-5xl font-bold text-gold/20 mb-6 group-hover:text-gold/40 transition-colors">
                  {v.num}
                </div>
                <h3 className="text-dark text-2xl font-bold mb-3">{v.title}</h3>
                <p className="text-dark/50 leading-relaxed">{v.desc}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </section>

      {/* Team */}
      <section className="bg-dark/5 py-24 md:py-36">
        <div className="max-w-7xl mx-auto px-6">
          <AnimatedSection className="mb-16">
            <span className="text-gold text-sm font-semibold uppercase tracking-widest">
              03 — Ons Team
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-dark mt-4">
              De mensen achter<br />AH/Systems
            </h2>
          </AnimatedSection>

          <StaggerContainer className="grid md:grid-cols-3 gap-8" staggerDelay={0.12}>
            {teamMembers.map((member) => (
              <StaggerItem key={member.name}>
                <div className="group">
                  <ImageReveal className="aspect-[3/4] relative w-full overflow-hidden mb-6">
                    <Image
                      src={member.image}
                      alt={member.name}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                  </ImageReveal>
                  <h3 className="text-xl font-bold text-dark">{member.name}</h3>
                  <p className="text-gold text-sm mt-1">{member.role}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Craftsmanship */}
      <section className="max-w-7xl mx-auto px-6 py-24 md:py-36">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <AnimatedSection direction="left">
            <ImageReveal className="aspect-[4/3] relative w-full">
              <Image
                src="https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=900&h=700&fit=crop&q=85"
                alt="Vakmanschap AH/Systems"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </ImageReveal>
          </AnimatedSection>
          <AnimatedSection direction="right" delay={0.15}>
            <span className="text-gold text-sm font-semibold uppercase tracking-widest">
              04 — Werkwijze
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-dark mt-4 mb-8 leading-tight">
              Van concept tot<br />oplevering
            </h2>
            <div className="space-y-8">
              {[
                { step: '1', title: 'Gratis Thuisadvies', desc: 'Een van onze adviseurs komt bij u thuis voor een vrijblijvend gesprek en opmeting.' },
                { step: '2', title: 'Ontwerp op Maat', desc: 'Wij maken een gedetailleerd ontwerp en een transparante offerte.' },
                { step: '3', title: 'Vakkundige Plaatsing', desc: 'Ons eigen montageteam plaatst uw product professioneel en stressvrij.' },
                { step: '4', title: 'Oplevering & Garantie', desc: 'Na oplevering ontvangt u uw garantiebewijs en blijven wij beschikbaar voor service.' },
              ].map((s) => (
                <div key={s.step} className="flex gap-6 items-start">
                  <div className="w-10 h-10 shrink-0 border border-gold flex items-center justify-center text-gold font-bold text-sm">
                    {s.step}
                  </div>
                  <div>
                    <h4 className="font-bold text-dark text-lg mb-1">{s.title}</h4>
                    <p className="text-dark/50">{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-dark py-24 md:py-36">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <AnimatedSection>
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-8 leading-tight">
              Klaar voor uw<br />
              <span className="text-gold">droomproject?</span>
            </h2>
            <p className="text-white/50 text-xl mb-12">
              Neem contact op voor een vrijblijvend adviesgesprek. Wij reageren binnen 24 uur.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center px-12 py-5 bg-gold text-dark font-bold text-lg hover:bg-white transition-all duration-300"
            >
              Neem Contact Op
            </Link>
          </AnimatedSection>
        </div>
      </section>
    </div>
  )
}
