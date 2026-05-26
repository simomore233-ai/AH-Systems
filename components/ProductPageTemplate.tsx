'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import AnimatedSection, { StaggerContainer, StaggerItem, ImageReveal } from './AnimatedSection'
import type { ProductData } from '@/lib/products'

export default function ProductPageTemplate({ product }: { product: ProductData }) {
  return (
    <div className="bg-white min-h-screen">
      {/* Hero */}
      <section className="relative h-screen flex items-end pb-24 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src={product.heroImage}
            alt={product.name}
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-dark/80 via-dark/30 to-transparent" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="inline-block text-gold text-sm font-semibold uppercase tracking-widest mb-4">
              AH/Systems
            </span>
            <h1 className="text-6xl md:text-8xl font-bold text-white leading-none mb-4">
              {product.name}
            </h1>
            <div className="flex items-center gap-6 mt-6">
              <span className="text-2xl font-bold text-gold">{product.price}</span>
              <div className="h-px w-16 bg-gold/50" />
              <span className="text-white/70 text-lg">{product.tagline}</span>
            </div>
          </motion.div>
        </div>
        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 right-8 z-10 flex flex-col items-center gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
        >
          <span className="text-white/40 text-xs uppercase tracking-widest rotate-90 origin-center translate-x-6">
            Scroll
          </span>
          <motion.div
            className="w-px h-12 bg-gold/60"
            animate={{ scaleY: [0, 1, 0], originY: 0 }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          />
        </motion.div>
      </section>

      {/* Gold divider */}
      <div className="h-px bg-gold/30 mx-6 md:mx-0" />

      {/* Description Section */}
      <section className="max-w-7xl mx-auto px-6 py-24 md:py-32">
        <div className="grid md:grid-cols-2 gap-16 lg:gap-24 items-center">
          <AnimatedSection direction="left">
            <span className="text-gold text-sm font-semibold uppercase tracking-widest">
              01 — Over dit product
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-dark mt-4 mb-8 leading-tight">
              {product.descriptionTitle}
            </h2>
            {product.descriptionText.split('\n\n').map((para, i) => (
              <p key={i} className="text-dark/70 leading-relaxed mb-4 text-lg">
                {para}
              </p>
            ))}
            <Link
              href="/contact"
              className="inline-flex items-center gap-3 mt-8 px-8 py-4 bg-dark text-white font-semibold hover:bg-gold hover:text-dark transition-all duration-300 group"
            >
              Offerte Aanvragen
              <svg
                className="w-4 h-4 transition-transform group-hover:translate-x-1"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </AnimatedSection>

          <AnimatedSection direction="right" delay={0.15}>
            <ImageReveal className="aspect-[4/5] relative w-full">
              <Image
                src={product.descriptionImage}
                alt={`${product.name} detail`}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </ImageReveal>
          </AnimatedSection>
        </div>
      </section>

      {/* Features */}
      <section className="bg-dark py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6">
          <AnimatedSection className="mb-16 text-center">
            <span className="text-gold text-sm font-semibold uppercase tracking-widest">
              02 — Kenmerken
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-white mt-4">
              Waarom kiezen voor<br />
              <span className="text-gold">AH/Systems?</span>
            </h2>
          </AnimatedSection>

          <StaggerContainer className="grid md:grid-cols-3 gap-8" staggerDelay={0.1}>
            {product.features.map((feature) => (
              <StaggerItem key={feature.title}>
                <div className="border border-gold/20 p-8 hover:border-gold/60 transition-all duration-300 group">
                  <div className="text-3xl mb-4">{feature.icon}</div>
                  <h3 className="text-white font-bold text-xl mb-3 group-hover:text-gold transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-white/50 leading-relaxed">{feature.description}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Gallery */}
      <section className="max-w-7xl mx-auto px-6 py-24 md:py-32">
        <AnimatedSection className="mb-16">
          <span className="text-gold text-sm font-semibold uppercase tracking-widest">
            03 — Galerij
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-dark mt-4">
            Realisaties
          </h2>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {product.gallery.map((img, i) => (
            <AnimatedSection key={i} delay={i * 0.08}>
              <ImageReveal className="aspect-[4/3] relative w-full overflow-hidden group">
                <Image
                  src={img}
                  alt={`${product.name} realisatie ${i + 1}`}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-dark/0 group-hover:bg-dark/20 transition-all duration-300" />
              </ImageReveal>
            </AnimatedSection>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-dark border-t border-gold/20 py-24 md:py-32">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <AnimatedSection>
            <span className="text-gold text-sm font-semibold uppercase tracking-widest">
              Klaar om te starten?
            </span>
            <h2 className="text-4xl md:text-6xl font-bold text-white mt-4 mb-8 leading-tight">
              Vraag uw vrijblijvende<br />
              <span className="text-gold">offerte aan</span>
            </h2>
            <p className="text-white/60 text-xl mb-12 max-w-2xl mx-auto">
              Onze adviseurs staan klaar om uw project te bespreken. Neem contact op via het
              formulier, telefoon of WhatsApp — wij reageren binnen 24 uur.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="px-10 py-5 bg-gold text-dark font-bold text-lg hover:bg-white transition-all duration-300"
              >
                Offerte Aanvragen
              </Link>
              <a
                href="https://wa.me/31612345678"
                target="_blank"
                rel="noopener noreferrer"
                className="px-10 py-5 border border-gold text-gold font-bold text-lg hover:bg-gold hover:text-dark transition-all duration-300 flex items-center justify-center gap-3"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                WhatsApp
              </a>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  )
}
