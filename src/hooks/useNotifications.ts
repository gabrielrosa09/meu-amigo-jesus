import { useCallback, useEffect, useRef } from 'react'
import { Activity, Prayer } from '../types'

export function useNotifications(
  activities: Activity[],
  prayers: Prayer[],
  enabled: boolean
) {
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([])

  const requestPermission = useCallback(async () => {
    if (!('Notification' in window)) return 'denied'
    if (Notification.permission === 'granted') return 'granted'
    if (Notification.permission === 'denied') return 'denied'
    return Notification.requestPermission()
  }, [])

  const scheduleNotifications = useCallback(() => {
    timersRef.current.forEach(clearTimeout)
    timersRef.current = []

    if (!enabled || Notification.permission !== 'granted') return

    const now = new Date()

    activities.forEach((activity) => {
      if (!activity.notificationEnabled || !activity.time || !activity.prayerId) return

      const prayer = prayers.find((p) => p.id === activity.prayerId)
      if (!prayer) return

      const [hours, minutes] = activity.time.split(':').map(Number)
      const target = new Date()
      target.setHours(hours, minutes, 0, 0)

      if (target <= now) {
        target.setDate(target.getDate() + 1)
      }

      const delay = target.getTime() - now.getTime()

      const timer = setTimeout(() => {
        new Notification(`${activity.icon} ${activity.name} — Hora de orar`, {
          body: prayer.title,
          icon: '/cross.svg',
          badge: '/cross.svg',
          tag: activity.id,
        })
        scheduleNotifications()
      }, delay)

      timersRef.current.push(timer)
    })
  }, [activities, prayers, enabled])

  useEffect(() => {
    scheduleNotifications()
    return () => timersRef.current.forEach(clearTimeout)
  }, [scheduleNotifications])

  return { requestPermission }
}
