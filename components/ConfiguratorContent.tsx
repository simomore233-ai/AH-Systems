'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'

interface ProductConfig {
  slug: string
  name: string
  image: string
  minPerM2: number
  maxPerM2: number
  minW: number; maxW: number
  minL: number; maxL: number
  unit: 'm²' | 'stuk'
  similar: string[]
}

const PRODUCTS: ProductConfig[] = [
  { slug: 'verandas', name: "Veranda's", image: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=400&h=300&fit=crop&q=80', minPerM2: 180, maxPerM2: 320, minW: 2, maxW: 12, minL: 2, maxL: 8, unit: 'm²', similar: ['tuinkamer', 'lamellendaken', 'pergolas'] },
  { slug: 'tuinkamer', name: 'Tuinkamer', image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop&q=80', minPerM2: 400, maxPerM2: 700, minW: 2, maxW: 10, minL: 2, maxL: 8, unit: 'm²', similar: ['verandas', 'glazen-schuifwanden', 'lamellendaken'] },
  { slug: 'pergolas', name: "Pergola's", image: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=400&h=300&fit=crop&q=80', minPerM2: 200, maxPerM2: 380, minW: 2, maxW: 15, minL: 2, maxL: 10, unit: 'm²', similar: ['verandas', 'lamellendaken', 'carport'] },
  { slug: 'lamellendaken', name: 'Lamellendaken', image: 'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=400&h=300&fit=crop&q=80', minPerM2: 350, maxPerM2: 550, minW: 2, maxW: 12, minL: 2, maxL: 8, unit: 'm²', similar: ['verandas', 'pergolas', 'zonwering'] },
  { slug: 'zonwering', name: 'Zonwering', image: 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=400&h=300&fit=crop&q=80', minPerM2: 80, maxPerM2: 200, minW: 1, maxW: 8, minL: 1, maxL: 5, unit: 'm²', similar: ['verandas', 'lamellendaken', 'pergolas'] },
  { slug: 'glazen-schuifwanden', name: 'Glazen Schuifwanden', image: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=400&h=300&fit=crop&q=80', minPerM2: 400, maxPerM2: 750, minW: 1, maxW: 10, minL: 1, maxL: 4, unit: 'm²', similar: ['tuinkamer', 'aluminium-kozijnen', 'verandas'] },
  { slug: 'aluminium-kozijnen', name: 'Aluminium Kozijnen', image: 'https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=400&h=300&fit=crop&q=80', minPerM2: 250, maxPerM2: 500, minW: 0.5, maxW: 4, minL: 0.5, maxL: 3, unit: 'm²', similar: ['binnendeuren', 'glazen-schuifwanden'] },
  { slug: 'binnendeuren', name: 'Binnendeuren', image: 'https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=400&h=300&fit=crop&q=80', minPerM2: 875, maxPerM2: 2000, minW: 0.6, maxW: 1.2, minL: 2, maxL: 2.6, unit: 'stuk', similar: ['aluminium-kozijnen', 'glazen-schuifwanden'] },
  { slug: 'carport', name: 'Carport', image: 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=400&h=300&fit=crop&q=80', minPerM2: 200, maxPerM2: 450, minW: 2.5, maxW: 8, minL: 4, maxL: 10, unit: 'm²', similar: ['verandas', 'pergolas'] },
]

const productMap = Object.fromEntries(PRODUCTS.map((p) => [p.slug, p]))

function formatEuro(n: number) {
  return new Intl.NumberFormat('nl-NL', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(n)
}

export default function ConfiguratorContent() {
  const [step, setStep] = useState(1)
  const [selected, setSelected] = useState<ProductConfig | null>(null)
  const [width, setWidth] = useState(3)
  const [length, setLength] = useState(4)

  const area = width * length
  const priceMin = selected ? Math.round(selected.minPerM2 * area / 50) * 50 : 0
  const priceMax = selected ? Math.round(selected.maxPerM2 * area / 50) * 50 : 0

  const similarProducts = selected
    ? selected.similar.map((s) => productMap[s]).filter(Boolean)
    : []

  return (
    <div className="bg-white min-h-screen pt-20">
      {/* Hero */}
      <section className="bg-dark py-20 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <span className="text-gold text-sm font-semibold uppercase tracking-widest">AH/Systems</span>
          <h1 className="text-5xl md:text-7xl font-bold text-white mt-4 mb-6 leading-tight">
            Productconfigurator
          </h1>
          <p className="text-white/50 text-xl">
            Voer uw afmetingen in en ontvang direct een indicatieve prijs.
          </p>
        </div>
      </section>

      {/* Step indicator */}
      <div className="border-b border-dark/10">
        <div className="max-w-4xl mx-auto px-6 flex">
          {[
            { n: 1, label: 'Product kiezen' },
            { n: 2, label: 'Afmetingen invoeren' },
            { n: 3, label: 'Resultaat' },
          ].map((s, i) => (
            <div key={s.n} className="flex items-center">
              <button
                onClick={() => step > s.n && setStep(s.n)}
                className={`flex items-center gap-3 py-5 px-2 border-b-2 transition-all ${
                  step === s.n
                    ? 'border-gold text-dark'
                    : step > s.n
                    ? 'border-dark/20 text-dark/60 hover:text-dark'
                    : 'border-transparent text-dark/30'
                }`}
              >
                <span className={`w-7 h-7 rounded-full flex items-center justify-center text-sm font-bold ${
                  step === s.n ? 'bg-gold text-dark' : step > s.n ? 'bg-dark text-white' : 'bg-dark/10 text-dark/40'
                }`}>
                  {step > s.n ? '✓' : s.n}
                </span>
                <span className="font-medium text-sm hidden sm:block">{s.label}</span>
              </button>
              {i < 2 && <div className="w-8 h-px bg-dark/10 mx-2" />}
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-16">
        <AnimatePresence mode="wait">
          {/* ─── STEP 1: Product selection ─── */}
          {step === 1 && (
            <motion.div key="step1" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
              <h2 className="text-3xl font-bold text-dark mb-2">Welk product zoekt u?</h2>
              <p className="text-dark/50 mb-10">Selecteer het product waarvoor u een prijsindicatie wilt</p>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {PRODUCTS.map((p) => (
                  <button
                    key={p.slug}
                    onClick={() => { setSelected(p); setWidth(p.minW + (p.maxW - p.minW) / 3); setLength(p.minL + (p.maxL - p.minL) / 3); setStep(2) }}
                    className="group text-left border-2 border-dark/10 hover:border-gold transition-all duration-300 overflow-hidden"
                  >
                    <div className="aspect-[4/3] relative overflow-hidden">
                      <Image src={p.image} alt={p.name} fill className="object-cover transition-transform duration-500 group-hover:scale-105" sizes="(max-width: 640px) 100vw, 33vw" />
                      <div className="absolute inset-0 bg-dark/0 group-hover:bg-dark/20 transition-all duration-300" />
                    </div>
                    <div className="p-4">
                      <div className="font-bold text-dark group-hover:text-gold transition-colors">{p.name}</div>
                    </div>
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {/* ─── STEP 2: Dimensions ─── */}
          {step === 2 && selected && (
            <motion.div key="step2" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
              <h2 className="text-3xl font-bold text-dark mb-2">{selected.name}</h2>
              <p className="text-dark/50 mb-10">Voer de gewenste afmetingen in</p>

              <div className="grid md:grid-cols-2 gap-8 mb-10">
                <DimensionInput
                  label="Breedte"
                  value={width}
                  min={selected.minW}
                  max={selected.maxW}
                  step={0.1}
                  onChange={setWidth}
                />
                <DimensionInput
                  label={selected.unit === 'stuk' ? 'Hoogte' : 'Lengte / Diepte'}
                  value={length}
                  min={selected.minL}
                  max={selected.maxL}
                  step={0.1}
                  onChange={setLength}
                />
              </div>

              {/* Summary */}
              <div className="border border-dark/10 p-6 mb-8 bg-dark/[0.02]">
                <div className="grid grid-cols-3 gap-6 text-center">
                  <div>
                    <div className="text-2xl font-bold text-dark">{width.toFixed(1)} m</div>
                    <div className="text-dark/40 text-sm">Breedte</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-dark">{length.toFixed(1)} m</div>
                    <div className="text-dark/40 text-sm">{selected.unit === 'stuk' ? 'Hoogte' : 'Lengte'}</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-gold">{area.toFixed(1)} m²</div>
                    <div className="text-dark/40 text-sm">Totaal oppervlak</div>
                  </div>
                </div>
              </div>

              <div className="flex gap-4">
                <button onClick={() => setStep(1)} className="px-8 py-4 border border-dark/20 text-dark font-semibold hover:border-dark transition-colors">← Terug</button>
                <button onClick={() => setStep(3)} className="flex-1 py-4 bg-dark text-white font-bold hover:bg-gold hover:text-dark transition-all duration-300">
                  Bereken prijs →
                </button>
              </div>
            </motion.div>
          )}

          {/* ─── STEP 3: Result ─── */}
          {step === 3 && selected && (
            <motion.div key="step3" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
              <div className="text-center mb-12">
                <span className="text-gold text-sm font-semibold uppercase tracking-widest">Uw indicatie</span>
                <h2 className="text-3xl font-bold text-dark mt-3 mb-2">{selected.name}</h2>
                <p className="text-dark/50">
                  {width.toFixed(1)} m × {length.toFixed(1)} m = {area.toFixed(1)} m²
                </p>
              </div>

              {/* Price range */}
              <div className="bg-dark p-10 mb-10 text-center">
                <p className="text-white/40 text-sm uppercase tracking-widest mb-4">Indicatieve prijsrange</p>
                <div className="text-5xl md:text-7xl font-bold text-gold mb-3">
                  {formatEuro(priceMin)} – {formatEuro(priceMax)}
                </div>
                <p className="text-white/30 text-sm max-w-md mx-auto">
                  Dit is een vrijblijvende indicatie excl. BTW en montage. De exacte prijs hangt af van uw keuzes in materiaal, kleur en uitvoering.
                </p>
              </div>

              {/* CTA */}
              <div className="border border-gold/30 p-8 mb-12 flex flex-col sm:flex-row items-center justify-between gap-6">
                <div>
                  <h3 className="font-bold text-dark text-xl mb-1">Exacte offerte aanvragen?</h3>
                  <p className="text-dark/50">Wij berekenen uw exacte prijs — kosteloos en vrijblijvend.</p>
                </div>
                <Link href="/contact" className="shrink-0 px-10 py-4 bg-dark text-white font-bold hover:bg-gold hover:text-dark transition-all duration-300 whitespace-nowrap">
                  Offerte Aanvragen
                </Link>
              </div>

              {/* Similar products */}
              {similarProducts.length > 0 && (
                <div>
                  <h3 className="text-xl font-bold text-dark mb-6">Vergelijkbare producten</h3>
                  <div className="grid sm:grid-cols-3 gap-4">
                    {similarProducts.map((p) => (
                      <Link key={p.slug} href={`/${p.slug}`} className="group border border-dark/10 hover:border-gold transition-all duration-300 overflow-hidden">
                        <div className="aspect-[4/3] relative overflow-hidden">
                          <Image src={p.image} alt={p.name} fill className="object-cover transition-transform duration-500 group-hover:scale-105" sizes="33vw" />
                        </div>
                        <div className="p-4">
                          <div className="font-bold text-dark group-hover:text-gold transition-colors">{p.name}</div>
                          <div className="text-dark/40 text-sm mt-1">Bekijk product →</div>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              <div className="mt-8 flex gap-4">
                <button onClick={() => setStep(2)} className="px-8 py-4 border border-dark/20 text-dark font-semibold hover:border-dark transition-colors">← Afmetingen aanpassen</button>
                <button onClick={() => { setStep(1); setSelected(null) }} className="px-8 py-4 border border-dark/20 text-dark font-semibold hover:border-dark transition-colors">Nieuw product</button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

function DimensionInput({ label, value, min, max, step, onChange }: {
  label: string; value: number; min: number; max: number; step: number; onChange: (v: number) => void
}) {
  return (
    <div className="border border-dark/10 p-6">
      <label className="block text-xs uppercase tracking-widest text-dark/40 mb-4">{label}</label>
      <div className="flex items-center gap-4 mb-4">
        <button onClick={() => onChange(Math.max(min, parseFloat((value - step).toFixed(1))))}
          className="w-10 h-10 border border-dark/20 flex items-center justify-center text-dark hover:border-dark font-bold text-lg">−</button>
        <div className="flex-1 text-center">
          <span className="text-4xl font-bold text-dark">{value.toFixed(1)}</span>
          <span className="text-dark/40 ml-2">m</span>
        </div>
        <button onClick={() => onChange(Math.min(max, parseFloat((value + step).toFixed(1))))}
          className="w-10 h-10 border border-dark/20 flex items-center justify-center text-dark hover:border-dark font-bold text-lg">+</button>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        className="w-full accent-gold"
      />
      <div className="flex justify-between text-xs text-dark/30 mt-1">
        <span>{min} m</span>
        <span>{max} m</span>
      </div>
    </div>
  )
}
