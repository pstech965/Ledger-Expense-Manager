import React from 'react'
import { useExpense } from '../context/ExpenseContext'
import { formatCurrency } from '../utils/formatters'
import { TrendingUp, TrendingDown, Wallet, Scale } from 'lucide-react'

function StatCard({ type, label, amount, icon: Icon, sub }) {
  const positive = amount >= 0
  const cfg = {
    income:  { accent:'#4a7c59', tc:'text-moss-600',  bg:'bg-moss-500/10' },
    salary:  { accent:'#c49a2e', tc:'text-gold-600',  bg:'bg-gold-500/10' },
    expense: { accent:'#d45a5a', tc:'text-rose-600',  bg:'bg-rose-500/10' },
    balance: { accent: positive ? '#4a7c59':'#d45a5a',
               tc:     positive ? 'text-moss-600':'text-rose-600',
               bg:     positive ? 'bg-moss-500/10':'bg-rose-500/10' },
  }[type] ?? { accent:'#2d2010', tc:'text-ink-800', bg:'bg-ink-800/10' }

  return (
    <div className="card relative overflow-hidden animate-fade-in">
      <div className="absolute left-0 top-0 bottom-0 w-1 rounded-l-xl" style={{ background: cfg.accent }} />
      <div className="pl-3 flex items-start justify-between gap-2">
        <div className="min-w-0 flex-1">
          <p className="label text-ink-600/70 truncate">{label}</p>
          <p className={`font-display font-semibold mt-1 truncate ${cfg.tc}
                         text-lg xs:text-xl sm:text-2xl`}>
            {formatCurrency(amount)}
          </p>
          {sub && <p className="text-xs font-body mt-1 text-ink-500/60 truncate">{sub}</p>}
        </div>
        <div className={`w-8 h-8 sm:w-10 sm:h-10 rounded-lg ${cfg.bg} flex items-center justify-center shrink-0`}>
          <Icon size={16} className={cfg.tc} />
        </div>
      </div>
    </div>
  )
}

export default function StatCards() {
  const { getSummary, state } = useExpense()
  const { totalExpense, totalIncome, totalSalary, totalIn, balance } = getSummary()

  const { month, year } = state.filter
  const prevMonth = month === 0 ? 11 : month - 1
  const prevYear  = month === 0 ? year - 1 : year
  const prevTx    = state.transactions.filter(t => {
    const d = new Date(t.date)
    return !isNaN(d.getTime()) && d.getMonth() === prevMonth && d.getFullYear() === prevYear
  })
  const prevExpense = prevTx.filter(t => t.type==='expense').reduce((s,t)=>s+(Number(t.amount)||0),0)
  const prevIncome  = prevTx.filter(t => t.type==='income' ).reduce((s,t)=>s+(Number(t.amount)||0),0)

  const trend = (curr, prev) => {
    if (prev <= 0) return null
    const pct = (((curr-prev)/prev)*100).toFixed(1)
    return `${pct>=0?'↑':'↓'} ${Math.abs(pct)}% vs last month`
  }
  const savingsRate = totalIn > 0 ? ((balance/totalIn)*100).toFixed(1) : 0

  return (
    <div className="stat-grid">
      <StatCard type="income"  label="Total Income"   amount={totalIncome}  icon={TrendingUp}
        sub={trend(totalIncome, prevIncome) ?? 'No prior data'} />
      <StatCard type="salary"  label="Salary"         amount={totalSalary}  icon={Wallet}
        sub={`Total in: ${formatCurrency(totalIn)}`} />
      <StatCard type="expense" label="Total Expenses" amount={totalExpense} icon={TrendingDown}
        sub={trend(totalExpense, prevExpense) ?? 'No prior data'} />
      <StatCard type="balance" label="Net Balance"    amount={balance}      icon={Scale}
        sub={`${savingsRate}% savings rate`} />
    </div>
  )
}
