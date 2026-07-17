import { useState } from 'react'
import { Plus, Trash2, Bell, BellOff, ChevronRight } from 'lucide-react'
import { Activity, Prayer } from '../types'

interface Props {
  activities: Activity[]
  prayers: Prayer[]
  onUpdate: (activities: Activity[]) => void
}

const ICONS = ['🌅','☕','🍽️','💼','🏋️','🍴','🌙','📖','🚗','🏠','🙏','❤️','✝️','⛪','🌿','💧']

interface EditState {
  id: string
  name: string
  icon: string
  time: string
  prayerId: string
  notificationEnabled: boolean
}

function blank(): EditState {
  return { id: '', name: '', icon: '🙏', time: '', prayerId: '', notificationEnabled: true }
}

export function Schedule({ activities, prayers, onUpdate }: Props) {
  const [editing, setEditing] = useState<EditState | null>(null)
  const [isNew, setIsNew] = useState(false)

  const sorted = [...activities].sort((a, b) => {
    if (!a.time && !b.time) return 0
    if (!a.time) return 1
    if (!b.time) return -1
    return a.time.localeCompare(b.time)
  })

  function startNew() { setEditing(blank()); setIsNew(true) }

  function startEdit(a: Activity) {
    setEditing({
      id: a.id, name: a.name, icon: a.icon,
      time: a.time ?? '', prayerId: a.prayerId ?? '',
      notificationEnabled: a.notificationEnabled,
    })
    setIsNew(false)
  }

  function save() {
    if (!editing?.name.trim()) return
    if (isNew) {
      onUpdate([...activities, {
        id: `custom-${Date.now()}`,
        name: editing.name.trim(), icon: editing.icon,
        time: editing.time || null, prayerId: editing.prayerId || null,
        notificationEnabled: editing.notificationEnabled, isCustom: true,
      }])
    } else {
      onUpdate(activities.map((a) =>
        a.id !== editing.id ? a : {
          ...a, name: editing.name.trim(), icon: editing.icon,
          time: editing.time || null, prayerId: editing.prayerId || null,
          notificationEnabled: editing.notificationEnabled,
        }
      ))
    }
    setEditing(null)
  }

  function remove(id: string) { onUpdate(activities.filter((a) => a.id !== id)) }

  function toggleNotif(id: string) {
    onUpdate(activities.map((a) => a.id === id ? { ...a, notificationEnabled: !a.notificationEnabled } : a))
  }

  return (
    <div className="min-h-dvh pb-24">
      {/* Header */}
      <div className="pt-14 px-5 pb-5 flex items-center justify-between">
        <div>
          <p className="text-parchment-500 text-[10px] tracking-[0.18em] uppercase font-sans mb-1">
            Sua rotina
          </p>
          <h1 className="font-display italic text-2xl text-parchment-100">Agenda de Orações</h1>
        </div>
        <button
          onClick={startNew}
          className="flex items-center gap-1.5 text-gold-400 hover:text-gold-300 transition-colors text-sm font-sans"
        >
          <Plus size={16} />
          Nova
        </button>
      </div>

      <div className="px-5 space-y-2">
        {sorted.map((activity) => {
          const prayer = prayers.find((p) => p.id === activity.prayerId)
          return (
            <div
              key={activity.id}
              className="glass rounded-2xl px-4 py-4 flex items-center gap-3"
            >
              <span className="text-2xl shrink-0">{activity.icon}</span>
              <div className="flex-1 min-w-0">
                <button
                  onClick={() => startEdit(activity)}
                  className="flex items-center gap-1 text-left w-full group"
                >
                  <span className="text-parchment-100 text-sm font-sans group-hover:text-gold-300 transition-colors truncate">
                    {activity.name}
                  </span>
                  <ChevronRight size={13} className="text-parchment-600 shrink-0" />
                </button>
                <p className="text-parchment-500 text-xs mt-0.5 font-sans">
                  {activity.time ?? 'Sem horário'} · {prayer?.title ?? 'Sem oração'}
                </p>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <button
                  onClick={() => toggleNotif(activity.id)}
                  className={`transition-colors ${activity.notificationEnabled ? 'text-gold-400' : 'text-parchment-600'}`}
                >
                  {activity.notificationEnabled ? <Bell size={16} /> : <BellOff size={16} />}
                </button>
                {activity.isCustom && (
                  <button onClick={() => remove(activity.id)} className="text-parchment-600 hover:text-red-400 transition-colors">
                    <Trash2 size={15} />
                  </button>
                )}
              </div>
            </div>
          )
        })}
      </div>

      {/* Drawer */}
      {editing && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center"
          onClick={() => setEditing(null)}
        >
          <div
            className="absolute inset-0"
            style={{ background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(8px)', WebkitBackdropFilter: 'blur(8px)' }}
          />
          <div
            className="relative w-full max-w-lg rounded-t-3xl border-t border-x border-white/[0.08] flex flex-col"
            style={{ background: 'rgba(12,15,24,0.97)', maxHeight: '88dvh' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-10 h-1 rounded-full bg-parchment-600 mx-auto mt-3 mb-4 shrink-0" />

            <div className="px-5 pb-3 shrink-0">
              <h2 className="font-display italic text-xl text-parchment-100">
                {isNew ? 'Nova atividade' : 'Editar atividade'}
              </h2>
            </div>

            <div className="overflow-y-auto flex-1 px-5 space-y-5 pb-4">
              {/* Icons */}
              <div>
                <label className="text-parchment-500 text-[10px] tracking-[0.15em] uppercase font-sans block mb-2">Ícone</label>
                <div className="flex flex-wrap gap-2">
                  {ICONS.map((ic) => (
                    <button
                      key={ic}
                      onClick={() => setEditing({ ...editing, icon: ic })}
                      className={`text-xl p-2.5 rounded-xl border transition-colors ${
                        editing.icon === ic
                          ? 'border-gold-500 bg-gold-500/15'
                          : 'border-white/[0.07] hover:border-white/20'
                      }`}
                    >
                      {ic}
                    </button>
                  ))}
                </div>
              </div>

              {/* Name */}
              <div>
                <label className="text-parchment-500 text-[10px] tracking-[0.15em] uppercase font-sans block mb-2">Nome</label>
                <input
                  type="text"
                  value={editing.name}
                  onChange={(e) => setEditing({ ...editing, name: e.target.value })}
                  className="w-full bg-white/[0.05] border border-white/[0.08] rounded-xl px-4 py-3 text-parchment-100 placeholder-parchment-600 focus:outline-none focus:border-gold-500/40 font-sans text-sm"
                  placeholder="Ex: Meditação"
                />
              </div>

              {/* Time */}
              <div>
                <label className="text-parchment-500 text-[10px] tracking-[0.15em] uppercase font-sans block mb-2">Horário</label>
                <input
                  type="time"
                  value={editing.time}
                  onChange={(e) => setEditing({ ...editing, time: e.target.value })}
                  className="w-full bg-white/[0.05] border border-white/[0.08] rounded-xl px-4 py-3 text-parchment-100 focus:outline-none focus:border-gold-500/40 font-sans text-sm"
                />
              </div>

              {/* Prayer */}
              <div>
                <label className="text-parchment-500 text-[10px] tracking-[0.15em] uppercase font-sans block mb-2">Oração</label>
                <select
                  value={editing.prayerId}
                  onChange={(e) => setEditing({ ...editing, prayerId: e.target.value })}
                  className="w-full bg-white/[0.05] border border-white/[0.08] rounded-xl px-4 py-3 text-parchment-100 focus:outline-none focus:border-gold-500/40 font-sans text-sm"
                >
                  <option value="" className="bg-chapel-900">Selecionar oração...</option>
                  {prayers.map((p) => (
                    <option key={p.id} value={p.id} className="bg-chapel-900">{p.title}</option>
                  ))}
                </select>
              </div>

              {/* Notification */}
              <div className="flex items-center justify-between">
                <span className="text-parchment-200 text-sm font-sans">Notificação</span>
                <button
                  onClick={() => setEditing({ ...editing, notificationEnabled: !editing.notificationEnabled })}
                  className={`relative w-11 h-6 rounded-full transition-colors ${editing.notificationEnabled ? 'bg-gold-500' : 'bg-parchment-600/30'}`}
                >
                  <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-transform ${editing.notificationEnabled ? 'translate-x-6' : 'translate-x-1'}`} />
                </button>
              </div>
            </div>

            <div className="p-5 flex gap-3 shrink-0 border-t border-white/[0.06]">
              <button
                onClick={() => setEditing(null)}
                className="flex-1 py-3 rounded-2xl border border-white/[0.08] text-parchment-400 text-sm font-sans hover:text-parchment-100 transition-colors"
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
