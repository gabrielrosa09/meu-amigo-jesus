export interface Prayer {
  id: string
  title: string
  text: string
  category: PrayerCategory
  isCustom: boolean
  createdAt: number
}

export type PrayerCategory =
  | 'morning'
  | 'meals'
  | 'work'
  | 'exercise'
  | 'sleep'
  | 'general'
  | 'gratitude'
  | 'evening'

export interface Activity {
  id: string
  name: string
  icon: string
  time: string | null
  prayerId: string | null
  notificationEnabled: boolean
  isCustom: boolean
}

export type Page = 'home' | 'schedule' | 'prayers' | 'settings'
