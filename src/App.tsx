import { useState } from 'react'
import { Activity, Page, Prayer } from './types'
import { DEFAULT_PRAYERS } from './data/prayers'
import { DEFAULT_ACTIVITIES } from './data/activities'
import { useLocalStorage } from './hooks/useLocalStorage'
import { useNotifications } from './hooks/useNotifications'
import { Navigation } from './components/Navigation'
import { Home } from './pages/Home'
import { Schedule } from './pages/Schedule'
import { Prayers } from './pages/Prayers'
import { Settings } from './pages/Settings'

export default function App() {
  const [page, setPage] = useState<Page>('home')
  const [prayers, setPrayers] = useLocalStorage<Prayer[]>('maj-prayers', DEFAULT_PRAYERS)
  const [activities, setActivities] = useLocalStorage<Activity[]>('maj-activities', DEFAULT_ACTIVITIES)
  const [notificationsEnabled, setNotificationsEnabled] = useLocalStorage('maj-notifications', false)

  const { requestPermission } = useNotifications(activities, prayers, notificationsEnabled)

  async function handleToggleNotifications() {
    if (!notificationsEnabled) {
      const permission = await requestPermission()
      if (permission !== 'granted') return
    }
    setNotificationsEnabled(!notificationsEnabled)
  }

  function handleReset() {
    setPrayers(DEFAULT_PRAYERS)
    setActivities(DEFAULT_ACTIVITIES)
  }

  return (
    <div className="min-h-dvh max-w-lg mx-auto relative">
      {page === 'home' && <Home activities={activities} prayers={prayers} />}
      {page === 'schedule' && <Schedule activities={activities} prayers={prayers} onUpdate={setActivities} />}
      {page === 'prayers' && <Prayers prayers={prayers} onUpdate={setPrayers} />}
      {page === 'settings' && (
        <Settings
          notificationsEnabled={notificationsEnabled}
          onToggleNotifications={handleToggleNotifications}
          onReset={handleReset}
          prayers={prayers}
          activities={activities}
        />
      )}
      <Navigation current={page} onChange={setPage} />
    </div>
  )
}
