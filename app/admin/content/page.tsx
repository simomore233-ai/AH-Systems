'use client'

import { useState, useEffect } from 'react'

interface HomeData {
  heroSubtitle: string
  welkomTitle: string
  welkomText1: string
  welkomText2: string
}

export default function AdminContentPage() {
  const [data, setData] = useState<HomeData | null>(null)
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    fetch('/api/data/home')
      .then((r) => r.json())
      .then(setData)
  }, [])

  const handleChange = (key: keyof HomeData, value: string) => {
    setData((prev) => prev ? { ...prev, [key]: value } : prev)
  }

  const handleSave = async () => {
    setSaving(true)
    setSaved(false)
    setError('')
    const res = await fetch('/api/data/home', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    })
    setSaving(false)
    if (res.ok) {
      setSaved(true)
      setTimeout(() => setSaved(false), 3000)
    } else {
      setError('Opslaan mislukt. Probeer opnieuw.')
    }
  }

  if (!data) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-white/40">Laden...</div>
      </div>
    )
  }

  return (
    <div className="max-w-3xl">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white">Startpagina</h1>
          <p className="text-white/40 mt-1">Bewerk de inhoud van de homepage</p>
        </div>
        <button
          onClick={handleSave}
          disabled={saving}
          className="px-8 py-3 bg-gold text-dark font-bold hover:bg-white transition-all duration-300 disabled:opacity-50"
        >
          {saving ? 'Opslaan...' : saved ? '✓ Opgeslagen' : 'Opslaan'}
        </button>
      </div>

      {error && (
        <div className="mb-6 px-4 py-3 border border-red-500/40 bg-red-500/10 text-red-400 text-sm">{error}</div>
      )}

      <div className="space-y-6">
        <Field
          label="Hero ondertitel"
          hint="De kleine tekst onder de grote hero-titel"
          value={data.heroSubtitle}
          onChange={(v) => handleChange('heroSubtitle', v)}
        />
        <Field
          label="Welkom sectie — Titel"
          hint="De grote kop boven de welkomsttekst"
          value={data.welkomTitle}
          onChange={(v) => handleChange('welkomTitle', v)}
        />
        <Field
          label="Welkom sectie — Eerste alinea"
          value={data.welkomText1}
          onChange={(v) => handleChange('welkomText1', v)}
          multiline
        />
        <Field
          label="Welkom sectie — Tweede alinea"
          value={data.welkomText2}
          onChange={(v) => handleChange('welkomText2', v)}
          multiline
        />
      </div>
    </div>
  )
}

function Field({
  label,
  hint,
  value,
  onChange,
  multiline,
}: {
  label: string
  hint?: string
  value: string
  onChange: (v: string) => void
  multiline?: boolean
}) {
  return (
    <div className="border border-white/5 p-6">
      <label className="block text-xs uppercase tracking-widest text-white/40 mb-1">{label}</label>
      {hint && <p className="text-white/20 text-xs mb-3">{hint}</p>}
      {multiline ? (
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          rows={4}
          className="w-full bg-white/5 border border-white/10 px-4 py-3 text-white text-sm focus:outline-none focus:border-gold transition-colors resize-none"
        />
      ) : (
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full bg-white/5 border border-white/10 px-4 py-3 text-white text-sm focus:outline-none focus:border-gold transition-colors"
        />
      )}
    </div>
  )
}
