import { Home, Calendar, BookOpen, Settings } from 'lucide-react'
import { Page } from '../types'

interface Props {
  current: Page
  onChange: (page: Page) => void
}

const TABS: { id: Page; Icon: typeof Home; label: string }[] = [
  { id: 'home',     Icon: Home,      label: 'Início'  },
  { id: 'schedule', Icon: Calendar,  label: 'Agenda'  },
  { id: 'prayers',  Icon: BookOpen,  label: 'Orações' },
  { id: 'settings', Icon: Settings,  label: 'Config'  },
]

export function Navigation({ current, onChange }: Props) {
  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-50"
      style={{
        background: 'rgba(7, 9, 14, 0.85)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        borderTop: '1px solid rgba(255,255,255,0.055)',
      }}
    >
      <div className="flex max-w-lg mx-auto px-2 pb-safe">
        {TABS.map(({ id, Icon, label }) => {
          const active = current === id
          return (
            <button
              key={id}
              onClick={() => onChange(id)}
              aria-label={label}
              className="flex-1 flex flex-col items-center gap-1.5 py-3 relative group"
            >
              <Icon
                size={22}
                strokeWidth={active ? 2 : 1.5}
                className={`transition-colors duration-200 ${
                  active ? 'text-gold-400' : 'text-parchment-500 group-hover:text-parchment-300'
                }`}
              />
              {active && (
                <span className="absolute bottom-2 w-1 h-1 rounded-full bg-gold-400" />
              )}
            </button>
          )
        })}
      </div>
    </nav>
  )
}
