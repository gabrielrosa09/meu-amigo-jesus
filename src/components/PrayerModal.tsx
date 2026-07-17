import { useEffect } from 'react'
import { X } from 'lucide-react'
import { Prayer } from '../types'

interface Props {
  prayer: Prayer | null
  activityName?: string
  activityIcon?: string
  onClose: () => void
}

export function PrayerModal({ prayer, activityName, activityIcon, onClose }: Props) {
  useEffect(() => {
    if (!prayer) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = prev }
  }, [prayer])

  useEffect(() => {
    if (!prayer) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [prayer, onClose])

  if (!prayer) return null

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col"
      style={{
        background: `
          radial-gradient(ellipse 120% 55% at 50% 110%, rgba(160, 88, 18, 0.28) 0%, transparent 65%),
          radial-gradient(ellipse 70% 70% at 85% 5%, rgba(25, 35, 75, 0.18) 0%, transparent 60%),
          linear-gradient(180deg, #07090E 0%, #0A0C15 55%, #0E0A08 100%)
        `,
      }}
    >
      {/* Top bar */}
      <div className="flex items-center justify-between px-5 pt-12 pb-4 shrink-0">
        <div className="flex items-center gap-2">
          {activityIcon && <span className="text-xl">{activityIcon}</span>}
          {activityName && (
            <span className="text-gold-400 text-xs tracking-[0.15em] uppercase font-sans">
              {activityName}
            </span>
          )}
        </div>
        <button
          onClick={onClose}
          className="text-parchment-500 hover:text-parchment-100 transition-colors"
        >
          <X size={20} strokeWidth={1.5} />
        </button>
      </div>

      {/* Signature cross mark */}
      <div className="text-center shrink-0 pb-5">
        <svg width="24" height="34" viewBox="0 0 24 34" fill="none" xmlns="http://www.w3.org/2000/svg" className="mx-auto opacity-60">
          <rect x="10.5" y="0" width="3" height="34" rx="1.5" fill="#C49040" />
          <rect x="0"    y="10" width="24" height="3"  rx="1.5" fill="#C49040" />
        </svg>
      </div>

      {/* Prayer title */}
      <div className="px-8 text-center shrink-0 pb-8">
        <h2 className="font-display italic text-3xl text-parchment-100 leading-tight">
          {prayer.title}
        </h2>
      </div>

      {/* Prayer text */}
      <div className="flex-1 overflow-y-auto px-8 pb-4 scrollbar-hide">
        <div className="max-w-sm mx-auto">
          <p
            className="font-serif text-parchment-200 text-lg leading-[2] whitespace-pre-line text-center"
            style={{ letterSpacing: '0.01em' }}
          >
            {prayer.text}
          </p>
        </div>
        {/* Fade-out at bottom */}
        <div className="h-12" />
      </div>

      {/* Bottom fade + Amém button */}
      <div
        className="shrink-0 px-6 pb-10 pt-6"
        style={{
          background: 'linear-gradient(0deg, rgba(7,9,14,0.95) 60%, transparent 100%)',
        }}
      >
        <button
          onClick={onClose}
          className="w-full py-4 rounded-full font-sans font-semibold text-chapel-950 transition-opacity hover:opacity-90"
          style={{ background: 'linear-gradient(135deg, #D9B070 0%, #C49040 100%)' }}
        >
          Amém 🙏
        </button>
      </div>
    </div>
  )
}
