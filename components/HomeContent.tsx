'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import AnimatedSection, { StaggerContainer, StaggerItem, ImageReveal } from './AnimatedSection'
import type { HomeContent as HomeData } from '@/lib/db'

interface ProductItem { name: string; price: string; slug: string; image: string }

interface Props {
  homeData: HomeData
  products: ProductItem[]
}

/* ─── Hero word animation ─── */
const heroWords = ['Transformeer', 'Uw', 'Buitenleven']

const wordContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.18, delayChildren: 0.3 } },
}

const wordItem = {
  hidden: { opacity: 0, y: 50 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
}

export default function HomeContent({ homeData, products }: Props) {
  const statsRef = useRef(null)
  const statsInView = useInView(statsRef, { once: true, margin: '-80px' })

  return (
    <div className="bg-white">
      {/* ═══════════════════════════════════════
          HERO
      ═══════════════════════════════════════ */}
      <section className="relative h-screen flex items-center overflow-hidden">
        {/* Background image */}
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1920&h=1080&fit=crop&q=85"
            alt="Luxe veranda AH/Systems"
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-dark/85 via-dark/50 to-dark/20" />
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
          <motion.div
            variants={wordContainer}
            initial="hidden"
            animate="show"
            className="overflow-hidden"
          >
            <div className="flex flex-wrap gap-x-5 gap-y-2 mb-6">
              {heroWords.map((word, i) => (
                <motion.span
                  key={word}
                  variants={wordItem}
                  className={`block text-6xl md:text-8xl lg:text-[7rem] font-bold leading-none ${
                    i === heroWords.length - 1
                      ? 'text-gold relative'
                      : 'text-white'
                  }`}
                >
                  {word}
                  {i === heroWords.length - 1 && (
                    <motion.span
                      className="absolute bottom-1 left-0 h-1 bg-gold"
                      initial={{ width: '0%' }}
                      animate={{ width: '100%' }}
                      transition={{ delay: 1.2, duration: 0.8, ease: 'easeInOut' }}
                    />
                  )}
                </motion.span>
              ))}
            </div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.6 }}
              className="text-white/70 text-xl max-w-xl mb-10"
            >
              {homeData.heroSubtitle}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1, duration: 0.6 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Link
                href="/contact"
                className="inline-flex items-center justify-center px-10 py-5 bg-gold text-dark font-bold text-lg hover:bg-white transition-all duration-300 group"
              >
                Offerte Aanvragen
                <svg
                  className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
              <Link
                href="/verandas"
                className="inline-flex items-center justify-center px-10 py-5 border border-white/40 text-white font-semibold hover:border-gold hover:text-gold transition-all duration-300"
              >
                Ontdek Producten
              </Link>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8 }}
        >
          <span className="text-white/40 text-xs uppercase tracking-widest">Scroll</span>
          <motion.div
            className="w-px h-14 bg-gradient-to-b from-gold/60 to-transparent"
            animate={{ scaleY: [0, 1, 0], originY: 0 }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
          />
        </motion.div>
      </section>

      {/* ═══════════════════════════════════════
          STATS BAR
      ═══════════════════════════════════════ */}
      <div ref={statsRef} className="bg-dark border-y border-gold/20">
        <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { number: '1200+', label: 'Projecten Gerealiseerd' },
            { number: '15+', label: 'Jaar Ervaring' },
            { number: '98%', label: 'Tevreden Klanten' },
            { number: '10jr', label: 'Garantie' },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={statsInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className="text-center"
            >
              <div className="text-4xl font-bold text-gold mb-1">{stat.number}</div>
              <div className="text-white/50 text-sm">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* ═══════════════════════════════════════
          WELKOM SECTION
      ═══════════════════════════════════════ */}
      <section className="max-w-7xl mx-auto px-6 py-24 md:py-36">
        <div className="grid md:grid-cols-2 gap-16 lg:gap-28 items-center">
          <AnimatedSection direction="left">
            <span className="text-gold text-sm font-semibold uppercase tracking-widest">
              Welkom bij AH/Systems
            </span>
            <h2 className="text-4xl md:text-6xl font-bold text-dark mt-4 mb-8 leading-tight">
              {homeData.welkomTitle}
            </h2>
            <p className="text-dark/60 text-lg leading-relaxed mb-6">
              {homeData.welkomText1}
            </p>
            <p className="text-dark/60 text-lg leading-relaxed mb-10">
              {homeData.welkomText2}
            </p>
            <Link
              href="/over-ah-system"
              className="inline-flex items-center gap-2 text-dark font-semibold border-b border-gold pb-1 hover:text-gold transition-colors"
            >
              Ons verhaal
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </AnimatedSection>

          <AnimatedSection direction="right" delay={0.15}>
            <ImageReveal className="aspect-[3/4] relative w-full">
              <Image
                src="https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=900&h=1200&fit=crop&q=85"
                alt="AH/Systems veranda project"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </ImageReveal>
          </AnimatedSection>
        </div>
      </section>

      {/* Gold divider */}
      <div className="max-w-7xl mx-auto px-6">
        <div className="h-px bg-gold/20" />
      </div>

      {/* ═══════════════════════════════════════
          PRODUCTS GRID
      ═══════════════════════════════════════ */}
      <section className="max-w-7xl mx-auto px-6 py-24 md:py-36">
        <AnimatedSection className="mb-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mt-4">
            <h2 className="text-4xl md:text-6xl font-bold text-dark leading-tight">
              Onze Producten
            </h2>
            <p className="text-dark/50 max-w-xs text-right hidden md:block">
              Elk product op maat gemaakt, vakkundig gemonteerd en voorzien van garantie.
            </p>
          </div>
        </AnimatedSection>

        <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" staggerDelay={0.08}>
          {products.map((product) => (
            <StaggerItem key={product.slug}>
              <Link href={`/${product.slug}`} className="group block">
                <div className="overflow-hidden relative aspect-[4/3] bg-gray-100">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-dark/0 group-hover:bg-dark/30 transition-all duration-500" />
                </div>
                <div className="pt-5 pb-6 border-b border-dark/10 group-hover:border-gold transition-colors duration-300">
                  <div className="flex items-end justify-between">
                    <div>
                      <h3 className="text-xl font-bold text-dark group-hover:text-gold transition-colors">
                        {product.name}
                      </h3>
                      <p className="text-dark/50 text-sm mt-1">{product.price}</p>
                    </div>
                    <svg
                      className="w-5 h-5 text-dark/30 group-hover:text-gold transition-all duration-300 group-hover:translate-x-1"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </div>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </section>

      {/* ═══════════════════════════════════════
          WHY US SECTION
      ═══════════════════════════════════════ */}
      <section className="bg-dark py-24 md:py-36">
        <div className="max-w-7xl mx-auto px-6">
          <AnimatedSection className="mb-20 text-center">
            <span className="text-gold text-sm font-semibold uppercase tracking-widest">
              Waarom AH/Systems
            </span>
            <h2 className="text-4xl md:text-6xl font-bold text-white mt-4">
              Kwaliteit zonder<br />compromis<br /><span className="text-gold">Maatwerk uit eigen fabriek</span>
            </h2>
          </AnimatedSection>

          <StaggerContainer className="grid md:grid-cols-3 gap-1" staggerDelay={0.12}>
            {[
              {
                num: '01',
                title: 'Persoonlijk Advies',
                desc: 'Elk project begint met een gratis thuisadvies. Onze experts denken mee over design, functionaliteit en budget.',
              },
              {
                num: '02',
                title: 'Vakkundig Gemonteerd',
                desc: 'Ons eigen montageteam garandeert een perfecte plaatsing. Geen onderaannemers — enkel eigen mensen.',
              },
              {
                num: '03',
                title: '10 Jaar Garantie',
                desc: 'Wij staan voor onze kwaliteit. Ruime garantie op constructie, materiaal en afwerking.',
              },
            ].map((item) => (
              <StaggerItem key={item.num}>
                <div className="border border-white/10 p-10 hover:border-gold/40 transition-all duration-300 group h-full">
                  <div className="text-6xl font-bold text-gold/20 mb-6 group-hover:text-gold/40 transition-colors">
                    {item.num}
                  </div>
                  <h3 className="text-white text-2xl font-bold mb-4">{item.title}</h3>
                  <p className="text-white/50 leading-relaxed">{item.desc}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>


      {/* ═══════════════════════════════════════
          NIET ZEKER — CTA BANNER
      ═══════════════════════════════════════ */}
      <section className="max-w-7xl mx-auto px-6 py-24 md:py-36">
        <AnimatedSection>
          <div className="border border-gold bg-dark p-12 md:p-20 flex flex-col md:flex-row items-center justify-between gap-10">
            <div>
              <span className="text-gold text-sm font-semibold uppercase tracking-widest">
                Gratis Advies
              </span>
              <h2 className="text-3xl md:text-5xl font-bold text-white mt-4 mb-4 leading-tight">
                Niet zeker wat u<br />
                nodig heeft?
              </h2>
              <p className="text-white/50 text-lg max-w-lg">
                Onze adviseurs denken graag met u mee. Geheel vrijblijvend en kosteloos. Wij komen
                bij u thuis, meten op en geven persoonlijk advies.
              </p>
            </div>
            <div className="flex flex-col gap-4 shrink-0">
              <Link
                href="/contact"
                className="px-10 py-5 bg-gold text-dark font-bold text-lg hover:bg-white transition-all duration-300 text-center whitespace-nowrap"
              >
                Gratis Adviesgesprek
              </Link>
              <a
                href="tel:+31612345678"
                className="px-10 py-5 border border-gold/40 text-gold font-semibold hover:border-gold transition-all duration-300 text-center"
              >
                +31 6 12 34 56 78
              </a>
            </div>
          </div>
        </AnimatedSection>
      </section>

      {/* ═══════════════════════════════════════
          TESTIMONIALS
      ═══════════════════════════════════════ */}
      <section className="bg-dark/5 py-24 md:py-36 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <AnimatedSection className="mb-16 text-center">
            <span className="text-gold text-sm font-semibold uppercase tracking-widest">
              05 — Ervaringen
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-dark mt-4">
              Wat zeggen onze klanten?
            </h2>
          </AnimatedSection>

          <StaggerContainer className="grid md:grid-cols-3 gap-8" staggerDelay={0.1}>
            {[
              {
                name: 'Pieter & Marjan V.',
                location: 'Amsterdam',
                text: 'De veranda van AH/Systems heeft ons terras compleet getransformeerd. Prachtig vakwerk, snel geplaatst en het team was top. Absoluut een aanrader!',
                rating: 5,
              },
              {
                name: 'Familie De Groot',
                location: 'Utrecht',
                text: 'Al maanden genieten wij van onze nieuwe tuinkamer. Van advies tot plaatsing: alles verliep vlekkeloos. Precies zoals afgesproken, op tijd en binnen budget.',
                rating: 5,
              },
              {
                name: 'R. Hofstede',
                location: 'Rotterdam',
                text: 'Het lamellendak is een geweldige investering. We kunnen nu bijna het hele jaar buiten zitten. Kwaliteit is uitstekend en de service na oplevering ook.',
                rating: 5,
              },
            ].map((review) => (
              <StaggerItem key={review.name}>
                <div className="bg-white p-8 border border-dark/5 hover:border-gold/30 transition-all duration-300">
                  <div className="flex gap-1 mb-6">
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <span key={i} className="text-gold text-lg">★</span>
                    ))}
                  </div>
                  <p className="text-dark/70 leading-relaxed mb-8 text-lg">
                    &ldquo;{review.text}&rdquo;
                  </p>
                  <div>
                    <div className="font-bold text-dark">{review.name}</div>
                    <div className="text-dark/40 text-sm">{review.location}</div>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>
    </div>
  )
}
