import React from 'react'
import { useExpense } from '../context/ExpenseContext'
import { BookOpen, Menu } from 'lucide-react'
import { NAV_ITEMS } from './DesktopSidebar'
import { useMobileNav } from '../context/MobileNavContext'

export default function MobileTopBar() {
  const { state }  = useExpense()
  const { openDrawer } = useMobileNav()
  const current = NAV_ITEMS.find(n => n.id === state.view)

  return (
    <header className="lg:hidden w-full bg-ink-900 text-cream-50
                        flex items-center justify-between px-4 py-3
                        border-b border-cream-100/10 shadow-md z-20 shrink-0">
      {/* Logo */}
      <div className="flex items-center gap-2">
        <div className="w-7 h-7 bg-gold-500 rounded-lg flex items-center justify-center">
          <BookOpen size={13} className="text-ink-900" />
        </div>
        <span className="font-display text-base leading-none text-cream-50">Ledger</span>
      </div>

      {/* Current page + hamburger */}
      <div className="flex items-center gap-3">
        {current && (
          <span className="text-xs text-cream-200/50 font-body">{current.label}</span>
        )}
        <button
          onClick={openDrawer}
          className="w-9 h-9 flex items-center justify-center rounded-lg
                     text-cream-200 hover:bg-cream-100/10 active:bg-cream-100/10
                     transition-colors">
          <Menu size={22} />
        </button>
      </div>
    </header>
  )
}
