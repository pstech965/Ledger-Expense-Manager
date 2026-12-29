import React, { useState } from 'react'
import { useExpense } from '../context/ExpenseContext'
import { formatCurrency } from '../utils/formatters'
import MonthSelector from '../components/MonthSelector'
import { Save, AlertTriangle, CheckCircle2, Edit2 } from 'lucide-react'

export default function Budget() {
  const { state, setBudget, CATEGORIES } = useExpense()
  const [editingCat, setEditingCat] = useState(null)
  const [inputVal,   setInputVal]   = useState('')

  const { month, year } = state.filter
  const expenses = state.transactions.filter(t => {
    const d = new Date(t.date)
    return t.type==='expense' && d.getMonth()===month && d.getFullYear()===year
  })
  const spentByCat = {}
  expenses.forEach(t=>{ spentByCat[t.category]=(spentByCat[t.category]||0)+(Number(t.amount)||0) })

  const totalBudget = Object.values(state.budget).reduce((s,v)=>s+(Number(v)||0),0)
  const totalSpent  = Object.values(spentByCat).reduce((s,v)=>s+v,0)
  const overallPct  = totalBudget>0?(totalSpent/totalBudget)*100:0

  const handleSave = cat => {
    const amt = parseFloat(inputVal)
    if (!isNaN(amt) && amt>=0) setBudget(cat,amt)
    setEditingCat(null); setInputVal('')
  }

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h2 className="font-display text-2xl sm:text-3xl text-ink-900">Budget Planner</h2>
          <p className="text-xs sm:text-sm text-ink-600/60 font-body mt-0.5">Set limits, track spending</p>
        </div>
        <MonthSelector/>
      </div>

      {/* Overall summary */}
      <div className="card">
        <div className="flex items-start sm:items-center justify-between gap-3 mb-4 flex-wrap">
          <div>
            <p className="label">Overall Budget</p>
            <div className="flex items-baseline gap-2 mt-1 flex-wrap">
              <span className="font-display text-xl sm:text-2xl text-ink-800">{formatCurrency(totalSpent)}</span>
              <span className="text-ink-600/50 text-xs sm:text-sm">of {formatCurrency(totalBudget)}</span>
            </div>
          </div>
          <div className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium
            ${overallPct>90?'bg-rose-100 text-rose-600':overallPct>70?'bg-gold-400/15 text-gold-600':'bg-moss-500/10 text-moss-600'}`}>
            {overallPct>90?<AlertTriangle size={14}/>:<CheckCircle2 size={14}/>}
            {overallPct.toFixed(1)}% used
          </div>
        </div>
        <div className="progress-bar h-3">
          <div className={`progress-fill ${overallPct>90?'bg-rose-500':overallPct>70?'bg-gold-500':'bg-moss-500'}`}
            style={{width:`${Math.min(100,overallPct)}%`}}/>
        </div>
        {totalBudget===0 && (
          <p className="text-xs text-ink-600/40 mt-2 font-body">Tap the pencil icon on any category below to set a budget</p>
        )}
      </div>

      {/* Category cards — 1 col mobile, 2 col sm, 3 col xl */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3">
        {CATEGORIES.expense.map(cat=>{
          const budget    = Number(state.budget[cat])||0
          const spent     = spentByCat[cat]||0
          const pct       = budget>0?(spent/budget)*100:0
          const isOver    = pct>100
          const isWarn    = pct>80&&pct<=100
          const isEditing = editingCat===cat

          return (
            <div key={cat} className="card">
              <div className="flex items-start justify-between mb-3">
                <div className="min-w-0 flex-1">
                  <p className="font-medium text-sm text-ink-800 font-body truncate">{cat}</p>
                  <p className="text-xs text-ink-600/50 mt-0.5 truncate">
                    {formatCurrency(spent)} spent{budget>0?` / ${formatCurrency(budget)}`:''}
                  </p>
                </div>
                <div className="flex items-center gap-1 shrink-0 ml-2">
                  {isOver && <AlertTriangle size={13} className="text-rose-500"/>}
                  {!isOver && budget>0 && <CheckCircle2 size={13} className="text-moss-500"/>}
                  {!isEditing && (
                    <button onClick={()=>{setEditingCat(cat);setInputVal(budget||'')}}
                      className="w-7 h-7 flex items-center justify-center rounded hover:bg-gold-500/15 text-ink-600/50 hover:text-gold-600 transition-colors">
                      <Edit2 size={13}/>
                    </button>
                  )}
                </div>
              </div>

              {isEditing ? (
                <div className="flex gap-2 items-center">
                  <input type="number" inputMode="decimal" autoFocus className="input-field py-2 text-sm flex-1"
                    placeholder="Budget amount" value={inputVal} onChange={e=>setInputVal(e.target.value)}
                    onKeyDown={e=>{if(e.key==='Enter')handleSave(cat);if(e.key==='Escape'){setEditingCat(null);setInputVal('')}}}/>
                  <button onClick={()=>handleSave(cat)} className="btn-success py-2 px-3 flex items-center gap-1 text-sm shrink-0">
                    <Save size={13}/>
                  </button>
                  <button onClick={()=>{setEditingCat(null);setInputVal('')}}
                    className="btn-secondary py-2 px-2.5 text-sm shrink-0">✕</button>
                </div>
              ) : (
                <>
                  <div className="progress-bar">
                    <div className={`progress-fill ${isOver?'bg-rose-500':isWarn?'bg-gold-500':'bg-moss-500'}`}
                      style={{width:budget>0?`${Math.min(100,pct)}%`:'0%'}}/>
                  </div>
                  {budget===0 ? (
                    <button onClick={()=>{setEditingCat(cat);setInputVal('')}}
                      className="mt-2 text-xs text-gold-500 hover:text-gold-600 font-body transition-colors">
                      + Set budget limit
                    </button>
                  ) : (
                    <p className={`text-xs mt-1.5 font-body ${isOver?'text-rose-500':'text-ink-600/40'}`}>
                      {isOver?`Over by ${formatCurrency(spent-budget)}`:`${formatCurrency(budget-spent)} left`}
                    </p>
                  )}
                </>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
