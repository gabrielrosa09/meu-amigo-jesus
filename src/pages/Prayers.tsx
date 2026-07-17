import { useState } from 'react'
import { Plus, Trash2, Edit2, Search } from 'lucide-react'
import { Prayer, PrayerCategory } from '../types'
import { PrayerModal } from '../components/PrayerModal'
import { CATEGORY_LABELS } from '../data/prayers'

interface Props {
  prayers: Prayer[]
  onUpdate: (prayers: Prayer[]) => void
}

interface EditState {
  id: string
  title: string
  text: string
  category: PrayerCategory
}

function blank(): EditState {
  return { id: '', title: '', text: '', category: 'general' }
}

export function Prayers({ prayers, onUpdate }: Props) {
  const [search, setSearch] = useState('')
  const [cat, setCat] = useState('all')
  const [viewing, setViewing] = useState<Prayer | null>(null)
  const [editing, setEditing] = useState<EditState | null>(null)
  const [isNew, setIsNew] = useState(false)

  const categories = ['all', ...Object.keys(CATEGORY_LABELS)]

  const filtered = prayers.filter((p) => {
    const ms = !search || p.title.toLowerCase().includes(search.toLowerCase()) || p.text.toLowerCase().includes(search.toLowerCase())
    const mc = cat === 'all' || p.category === cat
    return ms && mc
  })

  function save() {
    if (!editing?.title.trim() || !editing.text.trim()) return
    if (isNew) {
      onUpdate([...prayers, {
        id: `custom-${Date.now()}`,
        title: editing.title.trim(), text: editing.text.trim(),
        category: editing.category, isCustom: true, createdAt: Date.now(),
      }])
    } else {
      onUpdate(prayers.map((p) =>
        p.id !== editing.id ? p
          : { ...p, title: editing.title.trim(), text: editing.text.trim(), category: editing.category }
      ))
    }
    setEditing(null)
  }

  return (
    <div className="min-h-dvh pb-24">
      {/* Header */}
      <div className="pt-14 px-5 pb-5">
        <div className="flex items-center justify-between mb-5">
          <div>
            <p className="text-parchment-500 text-[10px] tracking-[0.18em] uppercase font-sans mb-1">Biblioteca</p>
            <h1 className="font-display italic text-2xl text-parchment-100">Orações</h1>
          </div>
          <button
            onClick={() => { setEditing(blank()); setIsNew(true) }}
            className="flex items-center gap-1.5 text-gold-400 hover:text-gold-300 transition-colors text-sm font-sans"
          >
            <Plus size={16} />
            Nova
          </button>
        </div>

        {/* Search */}
        <div className="relative mb-4">
          <Search size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-parchment-600" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar oração..."
            className="w-full glass rounded-2xl pl-10 pr-4 py-3 text-parchment-200 placeholder-parchment-600 focus:outline-none focus:border-gold-500/30 border border-transparent font-sans text-sm"
          />
        </div>

        {/* Category pills */}
        <div className="flex gap-2 overflow-x-auto scrollbar-hide">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={`shrink-0 px-3.5 py-1.5 rounded-full text-xs font-sans transition-colors ${
                cat === c
                  ? 'bg-gold-500 text-chapel-950 font-semibold'
                  : 'glass text-parchment-400 hover:text-parchment-200'
              }`}
            >
              {c === 'all' ? 'Todas' : CATEGORY_LABELS[c]}
            </button>
          ))}
        </div>
      </div>

      <div className="px-5 space-y-2">
        {filtered.length === 0 && (
          <p className="text-center text-parchment-600 py-12 font-sans text-sm">Nenhuma oração encontrada</p>
        )}
        {filtered.map((prayer) => (
          <div key={prayer.id} className="glass rounded-2xl p-4">
            <div className="flex items-start gap-3">
              <div className="flex-1 min-w-0">
                <button
                  onClick={() => setViewing(prayer)}
                  className="text-parchment-100 font-display italic text-base text-left hover:text-gold-300 transition-colors leading-tight"
                >
                  {prayer.title}
                </button>
                <div className="flex flex-wrap items-center gap-2 mt-1.5">
                  <span className="text-[10px] text-parchment-500 bg-white/[0.05] px-2 py-0.5 rounded-full font-sans">
                    {CATEGORY_LABELS[prayer.category] ?? prayer.category}
                  </span>
                  {prayer.isCustom && (
                    <span className="text-[10px] text-gold-500 bg-gold-500/10 px-2 py-0.5 rounded-full font-sans">
                      Personalizada
                    </span>
                  )}
                </div>
                <p className="text-parchment-500 text-xs mt-2 font-sans leading-relaxed line-clamp-2">
                  {prayer.text}
                </p>
              </div>
              {prayer.isCustom && (
                <div className="flex flex-col gap-2 shrink-0">
                  <button
                    onClick={() => { setEditing({ id: prayer.id, title: prayer.title, text: prayer.text, category: prayer.category }); setIsNew(false) }}
                    className="text-parchment-600 hover:text-parchment-300 transition-colors"
                  >
                    <Edit2 size={14} />
                  </button>
                  <button
                    onClick={() => onUpdate(prayers.filter((p) => p.id !== prayer.id))}
                    className="text-parchment-600 hover:text-red-400 transition-colors"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      <PrayerModal prayer={viewing} onClose={() => setViewing(null)} />

      {/* Edit/New drawer */}
      {editing && (
        <div className="fixed inset-0 z-50 flex items-end justify-center" onClick={() => setEditing(null)}>
          <div
            className="absolute inset-0"
            style={{ background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(8px)', WebkitBackdropFilter: 'blur(8px)' }}
          />
          <div
            className="relative w-full max-w-lg rounded-t-3xl border-t border-x border-white/[0.08] flex flex-col"
            style={{ background: 'rgba(12,15,24,0.97)', maxHeight: '90dvh' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-10 h-1 rounded-full bg-parchment-600 mx-auto mt-3 mb-4 shrink-0" />
            <div className="px-5 pb-3 shrink-0">
              <h2 className="font-display italic text-xl text-parchment-100">
                {isNew ? 'Nova oração' : 'Editar oração'}
              </h2>
            </div>

            <div className="overflow-y-auto flex-1 px-5 space-y-4 pb-4">
              <div>
                <label className="text-parchment-500 text-[10px] tracking-[0.15em] uppercase font-sans block mb-2">Título</label>
                <input
                  type="text"
                  value={editing.title}
                  onChange={(e) => setEditing({ ...editing, title: e.target.value })}
                  className="w-full bg-white/[0.05] border border-white/[0.08] rounded-xl px-4 py-3 text-parchment-100 placeholder-parchment-600 focus:outline-none focus:border-gold-500/40 font-sans text-sm"
                  placeholder="Nome da oração"
                />
              </div>
              <div>
                <label className="text-parchment-500 text-[10px] tracking-[0.15em] uppercase font-sans block mb-2">Categoria</label>
                <select
                  value={editing.category}
                  onChange={(e) => setEditing({ ...editing, category: e.target.value as PrayerCategory })}
                  className="w-full bg-white/[0.05] border border-white/[0.08] rounded-xl px-4 py-3 text-parchment-100 focus:outline-none focus:border-gold-500/40 font-sans text-sm"
                >
                  {Object.entries(CATEGORY_LABELS).map(([k, v]) => (
                    <option key={k} value={k} className="bg-chapel-900">{v}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-parchment-500 text-[10px] tracking-[0.15em] uppercase font-sans block mb-2">Texto da oração</label>
                <textarea
                  value={editing.text}
                  onChange={(e) => setEditing({ ...editing, text: e.target.value })}
                  rows={9}
                  className="w-full bg-white/[0.05] border border-white/[0.08] rounded-xl px-4 py-3 text-parchment-100 placeholder-parchment-600 focus:outline-none focus:border-gold-500/40 resize-none font-serif text-sm leading-relaxed"
                  placeholder="Escreva o texto da oração..."
                />
              </div>
            </div>

            <div className="p-5 flex gap-3 shrink-0 border-t border-white/[0.06]">
              <button
                onClick={() => setEditing(null)}
                className="flex-1 py-3 rounded-2xl border border-white/[0.08] text-parchment-400 text-sm font-sans"
              >
                Cancelar
              </button>
              <button
                onClick={save}
                className="flex-1 py-3 rounded-2xl font-sans font-semibold text-chapel-950 text-sm"
                style={{ background: 'linear-gradient(135deg, #D9B070 0%, #C49040 100%)' }}
              >
                Salvar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
