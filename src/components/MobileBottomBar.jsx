import React from 'react'
import { useExpense } from '../context/ExpenseContext'
import { Menu } from 'lucide-react'
import { NAV_ITEMS } from './DesktopSidebar'
import { useMobileNav } from '../context/MobileNavContext'

// Show first 5 items in bottom bar, rest in drawer
const BOTTOM_ITEMS = NAV_ITEMS.slice(0, 5)

export default function MobileBottomBar() {
  const { state, setView } = useExpense()
  const { openDrawer }     = useMobileNav()

  return (
    <nav
      className="lg:hidden fixed bottom-0 left-0 right-0 z-40
                 bg-ink-900 border-t border-cream-100/10 flex items-stretch"
      style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
    >
      {BOTTOM_ITEMS.map(({ id, icon: Icon, label }) => (
        <button
          key={id}
          onClick={() => setView(id)}
          className={`flex-1 flex flex-col items-center justify-center
                      gap-0.5 py-2 min-w-0 transition-colors
                      ${state.view === id
                        ? 'text-gold-400'
                        : 'text-cream-200/40 active:text-cream-200/80'
                      }`}
        >
          <Icon size={19} strokeWidth={state.view === id ? 2.5 : 1.8} />
          <span className="text-[9px] font-body font-medium truncate w-full
                           text-center leading-none mt-0.5 px-0.5">
            {label}
          </span>
        </button>
      ))}

      {/* More → opens drawer */}
      <button
        onClick={openDrawer}
        className="flex-1 flex flex-col items-center justify-center
                   gap-0.5 py-2 min-w-0 text-cream-200/40 active:text-cream-200/80
                   transition-colors"
      >
        <Menu size={19} strokeWidth={1.8} />
        <span className="text-[9px] font-body font-medium leading-none mt-0.5">More</span>
      </button>
    </nav>
  )
}
