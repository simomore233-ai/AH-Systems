'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Image from 'next/image'
import type { ProductData, ProductFeature } from '@/lib/products'

export default function ProductEditorPage() {
  const { slug } = useParams<{ slug: string }>()
  const router = useRouter()
  const [data, setData] = useState<ProductData | null>(null)
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    fetch(`/api/data/products/${slug}`)
      .then((r) => r.json())
      .then(setData)
  }, [slug])

  const set = <K extends keyof ProductData>(key: K, value: ProductData[K]) =>
    setData((prev) => prev ? { ...prev, [key]: value } : prev)

  const handleSave = async () => {
    setSaving(true); setSaved(false); setError('')
    const res = await fetch(`/api/data/products/${slug}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    })
    setSaving(false)
    if (res.ok) { setSaved(true); setTimeout(() => setSaved(false), 3000) }
    else setError('Opslaan mislukt.')
  }

  if (!data) return <div className="flex items-center justify-center h-64 text-white/40">Laden...</div>

  return (
    <div className="max-w-3xl">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <button onClick={() => router.back()} className="text-white/40 hover:text-white text-sm">← Terug</button>
        <div className="flex-1">
          <h1 className="text-3xl font-bold text-white">{data.name}</h1>
          <p className="text-white/40 mt-1">Productpagina bewerken</p>
        </div>
        <button
          onClick={handleSave}
          disabled={saving}
          className="px-8 py-3 bg-gold text-dark font-bold hover:bg-white transition-all disabled:opacity-50"
        >
          {saving ? 'Opslaan...' : saved ? '✓ Opgeslagen' : 'Opslaan'}
        </button>
      </div>

      {error && <div className="mb-6 px-4 py-3 border border-red-500/40 bg-red-500/10 text-red-400 text-sm">{error}</div>}

      <div className="space-y-6">
        {/* Basic info */}
        <Section title="Basisinformatie">
          <Field label="Productnaam" value={data.name} onChange={(v) => set('name', v)} />
          <Field label="Prijs (weergave)" value={data.price} onChange={(v) => set('price', v)} hint="bv. 'Vanaf €1.179' of 'Prijs op aanvraag'" />
          <Field label="Tagline" value={data.tagline} onChange={(v) => set('tagline', v)} />
          <Field label="SEO Paginatitel" value={data.seoTitle} onChange={(v) => set('seoTitle', v)} />
          <Field label="SEO Omschrijving" value={data.seoDescription} onChange={(v) => set('seoDescription', v)} multiline />
        </Section>

        {/* Images */}
        <Section title="Afbeeldingen">
          <ImageField label="Hero afbeelding (URL)" value={data.heroImage} onChange={(v) => set('heroImage', v)} />
          <ImageField label="Beschrijving afbeelding (URL)" value={data.descriptionImage} onChange={(v) => set('descriptionImage', v)} />
        </Section>

        {/* Description */}
        <Section title="Beschrijving sectie">
          <Field label="Sectietitel" value={data.descriptionTitle} onChange={(v) => set('descriptionTitle', v)} />
          <Field label="Beschrijvingstekst" value={data.descriptionText} onChange={(v) => set('descriptionText', v)} multiline rows={6} hint="Gebruik een lege regel om alinea's te scheiden" />
        </Section>

        {/* Features */}
        <Section title="Kenmerken">
          <div className="space-y-4">
            {data.features.map((f, i) => (
              <FeatureRow
                key={i}
                feature={f}
                onUpdate={(updated) => {
                  const features = [...data.features]
                  features[i] = updated
                  set('features', features)
                }}
                onRemove={() => {
                  const features = data.features.filter((_, fi) => fi !== i)
                  set('features', features)
                }}
              />
            ))}
            <button
              onClick={() => set('features', [...data.features, { icon: '✓', title: 'Nieuw kenmerk', description: 'Beschrijving' }])}
              className="w-full py-3 border border-dashed border-white/20 text-white/40 hover:border-gold/40 hover:text-gold transition-all text-sm"
            >
              + Kenmerk toevoegen
            </button>
          </div>
        </Section>

        {/* Gallery */}
        <Section title="Galerij (afbeelding-URL's)">
          <div className="space-y-3">
            {data.gallery.map((url, i) => (
              <div key={i} className="flex gap-3 items-start">
                {url && (
                  <div className="w-16 h-12 relative shrink-0 overflow-hidden">
                    <Image src={url} alt="" fill className="object-cover" sizes="64px" />
                  </div>
                )}
                <input
                  type="text"
                  value={url}
                  onChange={(e) => {
                    const gallery = [...data.gallery]; gallery[i] = e.target.value; set('gallery', gallery)
                  }}
                  className="flex-1 bg-white/5 border border-white/10 px-4 py-2 text-white text-sm focus:outline-none focus:border-gold transition-colors"
                  placeholder="https://images.unsplash.com/..."
                />
                <button
                  onClick={() => set('gallery', data.gallery.filter((_, gi) => gi !== i))}
                  className="text-white/20 hover:text-red-400 transition-colors px-2 py-2 text-lg"
                >
                  ×
                </button>
              </div>
            ))}
            <button
              onClick={() => set('gallery', [...data.gallery, ''])}
              className="w-full py-3 border border-dashed border-white/20 text-white/40 hover:border-gold/40 hover:text-gold transition-all text-sm"
            >
              + Afbeelding toevoegen
            </button>
          </div>
        </Section>
      </div>
    </div>
  )
}

/* ── Sub-components ── */

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="border border-white/5 overflow-hidden">
      <div className="px-6 py-4 border-b border-white/5 bg-white/[0.02]">
        <h2 className="text-white font-semibold text-sm uppercase tracking-widest">{title}</h2>
      </div>
      <div className="p-6 space-y-5">{children}</div>
    </div>
  )
}

function Field({ label, hint, value, onChange, multiline, rows = 4 }: {
  label: string; hint?: string; value: string; onChange: (v: string) => void; multiline?: boolean; rows?: number
}) {
  return (
    <div>
      <label className="block text-xs uppercase tracking-widest text-white/40 mb-1">{label}</label>
      {hint && <p className="text-white/20 text-xs mb-2">{hint}</p>}
      {multiline ? (
        <textarea rows={rows} value={value} onChange={(e) => onChange(e.target.value)}
          className="w-full bg-white/5 border border-white/10 px-4 py-3 text-white text-sm focus:outline-none focus:border-gold transition-colors resize-none" />
      ) : (
        <input type="text" value={value} onChange={(e) => onChange(e.target.value)}
          className="w-full bg-white/5 border border-white/10 px-4 py-3 text-white text-sm focus:outline-none focus:border-gold transition-colors" />
      )}
    </div>
  )
}

function ImageField({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <div>
      <label className="block text-xs uppercase tracking-widest text-white/40 mb-2">{label}</label>
      <div className="flex gap-4 items-start">
        {value && (
          <div className="w-24 h-16 relative shrink-0 overflow-hidden">
            <Image src={value} alt="" fill className="object-cover" sizes="96px" />
          </div>
        )}
        <input type="text" value={value} onChange={(e) => onChange(e.target.value)}
          className="flex-1 bg-white/5 border border-white/10 px-4 py-3 text-white text-sm focus:outline-none focus:border-gold transition-colors"
          placeholder="https://images.unsplash.com/..." />
      </div>
    </div>
  )
}

function FeatureRow({ feature, onUpdate, onRemove }: {
  feature: ProductFeature; onUpdate: (f: ProductFeature) => void; onRemove: () => void
}) {
  return (
    <div className="border border-white/10 p-4 flex gap-4 items-start">
      <input type="text" value={feature.icon} onChange={(e) => onUpdate({ ...feature, icon: e.target.value })}
        className="w-12 bg-white/5 border border-white/10 px-2 py-2 text-white text-center text-lg focus:outline-none focus:border-gold transition-colors"
        placeholder="☀️" />
      <div className="flex-1 space-y-2">
        <input type="text" value={feature.title} onChange={(e) => onUpdate({ ...feature, title: e.target.value })}
          className="w-full bg-white/5 border border-white/10 px-3 py-2 text-white text-sm focus:outline-none focus:border-gold transition-colors"
          placeholder="Kenmerk titel" />
        <input type="text" value={feature.description} onChange={(e) => onUpdate({ ...feature, description: e.target.value })}
          className="w-full bg-white/5 border border-white/10 px-3 py-2 text-white/70 text-sm focus:outline-none focus:border-gold transition-colors"
          placeholder="Korte beschrijving" />
      </div>
      <button onClick={onRemove} className="text-white/20 hover:text-red-400 transition-colors text-xl px-1">×</button>
    </div>
  )
}
