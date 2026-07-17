import { useState } from 'react'
import { Bell, BellOff, RefreshCw } from 'lucide-react'
import { Activity, Prayer } from '../types'

interface Props {
  notificationsEnabled: boolean
  onToggleNotifications: () => void
  onReset: () => void
  prayers: Prayer[]
  activities: Activity[]
}

export function Settings({ notificationsEnabled, onToggleNotifications, onReset, prayers, activities }: Props) {
  const [permStatus, setPermStatus] = useState<NotificationPermission | null>(
    'Notification' in window ? Notification.permission : null
  )
  const [confirmReset, setConfirmReset] = useState(false)

  async function handleToggle() {
    if (!notificationsEnabled && Notification.permission === 'default') {
      const res = await Notification.requestPermission()
      setPermStatus(res)
    }
    onToggleNotifications()
  }

  return (
    <div className="min-h-dvh pb-24">
      <div className="pt-14 px-5 pb-6">
        <p className="text-parchment-500 text-[10px] tracking-[0.18em] uppercase font-sans mb-1">Preferências</p>
        <h1 className="font-display italic text-2xl text-parchment-100">Configurações</h1>
      </div>

      <div className="px-5 space-y-3">
        {/* Notifications */}
        <div className="glass rounded-2xl p-5">
          <p className="text-parchment-400 text-[10px] tracking-[0.15em] uppercase font-sans mb-4">Lembretes</p>

          {permStatus === 'denied' && (
            <div className="bg-red-900/20 border border-red-800/30 rounded-xl p-3 mb-4 text-sm text-red-300 font-sans">
              Notificações bloqueadas no browser. Habilite nas configurações do navegador.
            </div>
          )}

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              {notificationsEnabled
                ? <Bell size={18} className="text-gold-400" />
                : <BellOff size={18} className="text-parchment-600" />
              }
              <div>
                <p className="text-parchment-100 text-sm font-sans">Lembretes de oração</p>
                <p className="text-parchment-500 text-xs font-sans">{notificationsEnabled ? 'Ativo' : 'Inativo'}</p>
              </div>
            </div>
            <button
              onClick={handleToggle}
              disabled={permStatus === 'denied'}
              className={`relative w-11 h-6 rounded-full transition-colors disabled:opacity-40 ${
                notificationsEnabled ? 'bg-gold-500' : 'bg-parchment-600/30'
              }`}
            >
              <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-transform ${
                notificationsEnabled ? 'translate-x-6' : 'translate-x-1'
              }`} />
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="glass rounded-2xl p-5">
          <p className="text-parchment-400 text-[10px] tracking-[0.15em] uppercase font-sans mb-4">Biblioteca</p>
          <div className="grid grid-cols-2 gap-3">
            {[
              { value: prayers.length,                             label: 'Orações no total'  },
              { value: activities.length,                          label: 'Atividades'         },
              { value: prayers.filter((p) => p.isCustom).length,  label: 'Orações pessoais',  gold: true },
              { value: activities.filter((a) => a.isCustom).length, label: 'Ativ. criadas',   gold: true },
            ].map(({ value, label, gold }) => (
              <div key={label} className="bg-white/[0.04] rounded-xl p-4 text-center">
                <p className={`text-2xl font-display font-semibold ${gold ? 'text-gold-400' : 'text-parchment-100'}`}>
                  {value}
                </p>
                <p className="text-parchment-500 text-[11px] font-sans mt-1">{label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Reset */}
        <div className="glass rounded-2xl p-5">
          <p className="text-parchment-400 text-[10px] tracking-[0.15em] uppercase font-sans mb-2">Restaurar</p>
          <p className="text-parchment-500 text-sm font-sans mb-4 leading-relaxed">
            Remove orações e atividades personalizadas. Volta ao estado inicial.
          </p>
          {!confirmReset ? (
            <button
              onClick={() => setConfirmReset(true)}
              className="flex items-center gap-2 text-red-400 hover:text-red-300 text-sm font-sans transition-colors"
            >
              <RefreshCw size={14} />
              Restaurar padrões
            </button>
          ) : (
            <div className="flex gap-3">
              <button
                onClick={() => setConfirmReset(false)}
                className="flex-1 py-2.5 rounded-xl border border-white/[0.08] text-parchment-400 text-sm font-sans"
              >
                Cancelar
              </button>
              <button
                onClick={() => { onReset(); setConfirmReset(false) }}
                className="flex-1 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white text-sm font-sans transition-colors"
              >
                Confirmar
              </button>
            </div>
          )}
        </div>

        {/* About */}
        <div className="text-center py-8">
          <svg width="28" height="40" viewBox="0 0 28 40" fill="none" className="mx-auto mb-3 opacity-40">
            <rect x="12" y="0"  width="4" height="40" rx="2" fill="#C49040" />
            <rect x="0"  y="12" width="28" height="4" rx="2" fill="#C49040" />
          </svg>
          <p className="font-display italic text-parchment-400 text-base">Meu Amigo Jesus</p>
          <p className="text-parchment-600 text-xs font-sans mt-1">v0.1.0</p>
        </div>
      </div>
    </div>
  )
}
