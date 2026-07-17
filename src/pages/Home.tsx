import { useState, useMemo, useEffect } from 'react'
import { Activity, Prayer } from '../types'
import { PrayerModal } from '../components/PrayerModal'

interface Props {
  activities: Activity[]
  prayers: Prayer[]
}

function getNextActivity(activities: Activity[], now: Date): Activity | null {
  const nowMins = now.getHours() * 60 + now.getMinutes()
  const sorted = [...activities]
    .filter((a) => a.time)
    .sort((a, b) => a.time!.localeCompare(b.time!))
  return (
    sorted.find((a) => {
      const [h, m] = a.time!.split(':').map(Number)
      return h * 60 + m > nowMins
    }) ?? sorted[0] ?? null
  )
}

function timeUntil(time: string, now: Date): string {
  const [h, m] = time.split(':').map(Number)
  const target = new Date(now)
  target.setHours(h, m, 0, 0)
  if (target <= now) target.setDate(target.getDate() + 1)
  const diff = Math.round((target.getTime() - now.getTime()) / 60000)
  if (diff < 60) return `em ${diff} min`
  const hrs = Math.floor(diff / 60)
  const mins = diff % 60
  return mins > 0 ? `em ${hrs}h ${mins}min` : `em ${hrs}h`
}

const WEEKDAYS = ['Domingo', 'Segunda-feira', 'Terça-feira', 'Quarta-feira', 'Quinta-feira', 'Sexta-feira', 'Sábado']
const MONTHS   = ['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro']

export function Home({ activities, prayers }: Props) {
  const [now, setNow] = useState(new Date())
  const [selectedActivity, setSelectedActivity] = useState<Activity | null>(null)

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 30_000)
    return () => clearInterval(id)
  }, [])

  const next = useMemo(() => getNextActivity(activities, now), [activities, now])
  const nextPrayer = useMemo(
    () => (next?.prayerId ? prayers.find((p) => p.id === next.prayerId) ?? null : null),
    [next, prayers]
  )

  const sortedActivities = useMemo(
    () => [...activities].filter((a) => a.time).sort((a, b) => a.time!.localeCompare(b.time!)),
    [activities]
  )

  const upcoming = useMemo(() => {
    if (!next) return sortedActivities
    const nextIdx = sortedActivities.findIndex((a) => a.id === next.id)
    if (nextIdx === -1) return sortedActivities
    // Show activities after next (wrap around if needed, skip next itself)
    const after = sortedActivities.slice(nextIdx + 1)
    const before = sortedActivities.slice(0, nextIdx)
    return [...after, ...before]
  }, [sortedActivities, next])

  const weekday = WEEKDAYS[now.getDay()]
  const dateStr = `${now.getDate()} de ${MONTHS[now.getMonth()]}`

  function openPrayer(activity: Activity) {
    setSelectedActivity(activity)
  }

  const selectedPrayer = selectedActivity
    ? prayers.find((p) => p.id === selectedActivity.prayerId) ?? null
    : null

  return (
    <div className="min-h-dvh pb-24 relative">
      {/* Header */}
      <div className="pt-14 px-6 pb-2 text-center">
        <p className="text-parchment-400 text-xs tracking-[0.18em] uppercase font-sans">
          {weekday}
        </p>
        <p className="text-parchment-300 text-sm mt-0.5">{dateStr}</p>
      </div>

      {/* Hero: next prayer card */}
      <div className="px-5 mt-4">
        <div
          className="glass rounded-3xl p-6 relative overflow-hidden"
          style={{ boxShadow: '0 0 60px rgba(160,88,18,0.08), 0 2px 30px rgba(0,0,0,0.5)' }}
        >
          {/* Signature cross watermark */}
          <svg
            width="90" height="126"
            viewBox="0 0 90 126"
            fill="none"
            className="absolute -right-3 -top-3 opacity-[0.04] pointer-events-none"
          >
            <rect x="37.5" y="0"  width="15" height="126" rx="7.5" fill="#C49040" />
            <rect x="0"    y="36" width="90" height="15"  rx="7.5" fill="#C49040" />
          </svg>

          {next ? (
            <>
              <p className="text-gold-500 text-[10px] tracking-[0.2em] uppercase font-sans mb-4">
                Próxima oração
              </p>

              <div className="flex items-center gap-3 mb-1">
                <span className="text-3xl">{next.icon}</span>
                <span className="text-parchment-300 text-sm font-sans">{next.name}</span>
              </div>

              <h2 className="font-display italic text-[26px] leading-tight text-parchment-100 mt-3 mb-1">
                {nextPrayer?.title ?? 'Sem oração configurada'}
              </h2>

              <p className="text-gold-400 text-sm font-sans mt-2 mb-5">
                {next.time} · {timeUntil(next.time!, now)}
              </p>

              {nextPrayer && (
                <button
                  onClick={() => openPrayer(next)}
                  className="w-full py-3.5 rounded-2xl font-sans font-semibold text-chapel-950 text-sm transition-opacity hover:opacity-90"
                  style={{ background: 'linear-gradient(135deg, #D9B070 0%, #C49040 100%)' }}
                >
                  Rezar agora
                </button>
              )}
            </>
          ) : (
            <div className="text-center py-4">
              <p className="text-parchment-400 font-sans text-sm">Nenhuma oração agendada</p>
            </div>
          )}
        </div>
      </div>

      {/* Upcoming today */}
      {upcoming.length > 0 && (
        <div className="mt-8 px-5">
          <p className="text-parchment-500 text-[10px] tracking-[0.18em] uppercase font-sans mb-3">
            Mais tarde hoje
          </p>
          <div className="flex gap-3 overflow-x-auto scrollbar-hide pb-1">
            {upcoming.map((activity) => {
              const prayer = prayers.find((p) => p.id === activity.prayerId)
              const [h, m] = activity.time!.split(':').map(Number)
              const t = new Date(now)
              t.setHours(h, m, 0, 0)
              if (t <= now) t.setDate(t.getDate() + 1)
              const isPast = t.getDate() === now.getDate() && t <= now

              return (
                <button
                  key={activity.id}
                  onClick={() => prayer && openPrayer(activity)}
                  className={`shrink-0 flex flex-col items-center gap-2 glass rounded-2xl px-4 py-4 transition-opacity ${
                    isPast ? 'opacity-35' : 'hover:bg-white/[0.06]'
                  }`}
                  style={{ minWidth: '80px' }}
                >
                  <span className="text-2xl">{activity.icon}</span>
                  <span className="text-parchment-300 text-xs font-sans">{activity.time}</span>
                  <span className="text-parchment-500 text-[10px] font-sans text-center leading-tight max-w-[70px] line-clamp-2">
                    {activity.name}
                  </span>
                </button>
              )
            })}
          </div>
        </div>
      )}

      {/* Full list toggle */}
      {sortedActivities.length > 0 && (
        <div className="mt-8 px-5">
          <p className="text-parchment-500 text-[10px] tracking-[0.18em] uppercase font-sans mb-3">
            Todas as orações do dia
          </p>
          <div className="space-y-2">
            {sortedActivities.map((activity) => {
              const prayer = prayers.find((p) => p.id === activity.prayerId)
              const isNext = activity.id === next?.id
              const [h, m] = activity.time!.split(':').map(Number)
              const t = new Date(now)
              t.setHours(h, m, 0, 0)
              const isPast = t < now && !isNext

              return (
                <button
                  key={activity.id}
                  onClick={() => prayer && openPrayer(activity)}
                  className={`w-full flex items-center gap-4 rounded-2xl px-4 py-3.5 transition-all text-left ${
                    isNext
                      ? 'glass border border-gold-500/20'
                      : isPast
                      ? 'opacity-30 hover:opacity-50'
                      : 'glass hover:bg-white/[0.06]'
                  }`}
                >
                  <span className="text-xl shrink-0">{activity.icon}</span>
                  <div className="flex-1 min-w-0">
                    <p className={`text-sm font-sans ${isNext ? 'text-parchment-100' : 'text-parchment-200'}`}>
                      {activity.name}
                    </p>
                    <p className="text-parchment-500 text-xs truncate font-sans">
                      {prayer?.title ?? 'Sem oração'}
                    </p>
                  </div>
                  <span className={`text-xs font-sans shrink-0 ${isNext ? 'text-gold-400' : 'text-parchment-500'}`}>
                    {activity.time}
                  </span>
                </button>
              )
            })}
          </div>
        </div>
      )}

      <PrayerModal
        prayer={selectedPrayer}
        activityName={selectedActivity?.name}
        activityIcon={selectedActivity?.icon}
        onClose={() => setSelectedActivity(null)}
      />
    </div>
  )
}
