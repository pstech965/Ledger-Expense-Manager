import React from 'react'
import { useExpense } from '../context/ExpenseContext'
import { MONTHS, YEARS } from '../utils/formatters'
import { ChevronLeft, ChevronRight } from 'lucide-react'

export default function MonthSelector() {
  const { state, setFilter } = useExpense()
  const { month, year } = state.filter

  const prev = () => month===0 ? setFilter({month:11,year:year-1}) : setFilter({month:month-1})
  const next = () => {
    const now = new Date()
    if (year > now.getFullYear() || (year===now.getFullYear() && month>=now.getMonth())) return
    month===11 ? setFilter({month:0,year:year+1}) : setFilter({month:month+1})
  }

  return (
    <div className="flex items-center gap-1">
      <button onClick={prev}
        className="w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center rounded-lg
                   border-2 border-ink-800/20 hover:border-ink-800/50 active:border-ink-800/50
                   transition-colors shrink-0">
        <ChevronLeft size={14} />
      </button>

      <div className="flex gap-1">
        <select value={month} onChange={e=>setFilter({month:parseInt(e.target.value)})}
          className="border-2 border-ink-800/20 rounded-lg px-2 py-1.5 text-xs sm:text-sm font-body
                     bg-cream-50 text-ink-800 focus:outline-none focus:border-ink-800/50
                     cursor-pointer appearance-none pr-5"
          style={{
            backgroundImage:"url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='10' viewBox='0 0 24 24' fill='none' stroke='%235c4a2a' stroke-width='2'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")",
            backgroundRepeat:'no-repeat', backgroundPosition:'right 6px center'
          }}>
          {MONTHS.map((m,i) => <option key={m} value={i}>{m.slice(0,3)}</option>)}
        </select>

        <select value={year} onChange={e=>setFilter({year:parseInt(e.target.value)})}
          className="border-2 border-ink-800/20 rounded-lg px-2 py-1.5 text-xs sm:text-sm font-body
                     bg-cream-50 text-ink-800 focus:outline-none focus:border-ink-800/50
                     cursor-pointer appearance-none pr-5"
          style={{
            backgroundImage:"url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='10' viewBox='0 0 24 24' fill='none' stroke='%235c4a2a' stroke-width='2'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")",
            backgroundRepeat:'no-repeat', backgroundPosition:'right 6px center'
          }}>
          {YEARS.map(y => <option key={y} value={y}>{y}</option>)}
        </select>
      </div>

      <button onClick={next}
        className="w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center rounded-lg
                   border-2 border-ink-800/20 hover:border-ink-800/50 active:border-ink-800/50
                   transition-colors shrink-0">
        <ChevronRight size={14} />
      </button>
    </div>
  )
}
