import React, { useEffect } from 'react'
import { useExpense } from '../context/ExpenseContext'
import { BookOpen, X } from 'lucide-react'
import { NAV_ITEMS } from './DesktopSidebar'
import { useMobileNav } from '../context/MobileNavContext'

export default function MobileDrawer() {
  const { state, setView } = useExpense()
  const { isOpen, closeDrawer } = useMobileNav()

  // Lock body scroll when open
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [isOpen])

  // Close when route changes
  useEffect(() => { closeDrawer() }, [state.view])

  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div
          className="lg:hidden fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
          onClick={closeDrawer}
        />
      )}

      {/* Drawer panel — slides in from RIGHT */}
      <aside
        className={`lg:hidden fixed top-0 right-0 bottom-0 z-50
                    w-72 max-w-[80vw] bg-ink-900 text-cream-100
                    flex flex-col shadow-2xl
                    transition-transform duration-300 ease-out
                    ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4
                        border-b border-cream-100/10 shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-gold-500 rounded-lg flex items-center justify-center shrink-0">
              <BookOpen size={15} className="text-ink-900" />
            </div>
            <div>
              <p className="font-display text-base text-cream-50 leading-none">Ledger</p>
              <p className="text-xs text-cream-200/40 font-body mt-0.5">Expense Manager</p>
            </div>
          </div>
          <button
            onClick={closeDrawer}
            className="w-9 h-9 flex items-center justify-center rounded-lg
                       text-cream-200 hover:bg-cream-100/10 active:bg-cream-100/10
                       transition-colors">
            <X size={20} />
          </button>
        </div>

        {/* Nav items */}
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {NAV_ITEMS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setView(id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl
                          text-sm font-body font-medium transition-all text-left
                ${state.view === id
                  ? 'bg-gold-500/20 text-gold-400 border border-gold-500/30'
                  : 'text-cream-200/60 hover:text-cream-50 hover:bg-cream-100/5 border border-transparent'
                }`}
            >
              <Icon size={18}
                className={`shrink-0 ${state.view===id ? 'text-gold-400' : 'text-cream-200/50'}`} />
              {label}
            </button>
          ))}
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-cream-100/10 shrink-0"
             style={{ paddingBottom: 'calc(1rem + env(safe-area-inset-bottom, 0px))' }}>
          <p className="text-xs text-cream-200/25 text-center font-body">
            All data stored locally on your device
          </p>
        </div>
      </aside>
    </>
  )
}
