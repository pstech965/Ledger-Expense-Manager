import React, { useState } from 'react'
import { useExpense } from '../context/ExpenseContext'
import StatCards from '../components/StatCards'
import MonthSelector from '../components/MonthSelector'
import TransactionModal from '../components/TransactionModal'
import { formatCurrency, formatDate, TYPE_COLORS, CHART_COLORS } from '../utils/formatters'
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell, Legend,
} from 'recharts'
import { Plus, TrendingUp, TrendingDown } from 'lucide-react'

const ttStyle = { borderRadius:10, border:'2px solid #1a1208', background:'#fdfcf8', fontFamily:'DM Sans', fontSize:12 }

export default function Dashboard() {
  const { state, getFilteredTransactions, getSummary, getMonthlyData, getCategoryBreakdown, setView } = useExpense()
  const [showModal, setShowModal] = useState(false)

  const summary     = getSummary()
  const monthlyData = getMonthlyData()
  const breakdown   = getCategoryBreakdown()
  const allTx       = getFilteredTransactions()
  const recent      = allTx.slice(0, 5)

  const { month, year } = state.filter
  const daysInMonth = new Date(year, month+1, 0).getDate()
  const dailyAvg    = daysInMonth > 0 ? summary.totalExpense / daysInMonth : 0
  const savingsRate = summary.totalIn > 0
    ? Math.max(0, Math.min(100, (summary.balance/summary.totalIn)*100)) : 0
  const incomeCount  = allTx.filter(t=>t.type==='income').length
  const expenseCount = allTx.filter(t=>t.type==='expense').length

  return (
    <div className="page">
      {/* Header */}
      <div className="page-header">
        <div>
          <h2 className="font-display text-2xl sm:text-3xl text-ink-900">Dashboard</h2>
          <p className="text-xs sm:text-sm text-ink-600/60 font-body mt-0.5">Financial overview</p>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <MonthSelector />
          <button onClick={()=>setShowModal(true)} className="btn-primary flex items-center gap-1.5">
            <Plus size={15}/><span>Add</span>
          </button>
        </div>
      </div>

      {/* Stat Cards */}
      <StatCards />

      {/* Quick stats — 1 col mobile, 3 col sm+ */}
      <div className="grid grid-cols-1 xs:grid-cols-3 gap-3">
        <div className="card">
          <p className="label text-ink-600/70">Savings Rate</p>
          <p className={`font-display text-2xl sm:text-3xl font-semibold mt-1
            ${savingsRate>=20?'text-moss-500':savingsRate>0?'text-gold-500':'text-rose-500'}`}>
            {savingsRate.toFixed(1)}%
          </p>
          <div className="progress-bar mt-2">
            <div className={`progress-fill ${savingsRate>=20?'bg-moss-500':savingsRate>0?'bg-gold-500':'bg-rose-500'}`}
              style={{width:`${savingsRate}%`}} />
          </div>
          <p className="text-xs text-ink-600/50 font-body mt-1.5">of income saved</p>
        </div>

        <div className="card">
          <p className="label text-ink-600/70">Transactions</p>
          <p className="font-display text-2xl sm:text-3xl font-semibold mt-1 text-ink-800">{allTx.length}</p>
          <div className="flex gap-3 mt-2">
            <div className="flex items-center gap-1">
              <TrendingUp size={12} className="text-moss-500"/>
              <span className="text-xs font-body text-ink-600/60">{incomeCount}</span>
            </div>
            <div className="flex items-center gap-1">
              <TrendingDown size={12} className="text-rose-500"/>
              <span className="text-xs font-body text-ink-600/60">{expenseCount}</span>
            </div>
          </div>
        </div>

        <div className="card">
          <p className="label text-ink-600/70">Daily Avg Spend</p>
          <p className="font-display text-2xl sm:text-3xl font-semibold mt-1 text-rose-500">
            {formatCurrency(dailyAvg)}
          </p>
          <p className="text-xs text-ink-600/50 font-body mt-1.5">per day this month</p>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-3 sm:gap-4">
        {/* Bar chart — full width mobile, 3/5 desktop */}
        <div className="card lg:col-span-3">
          <h3 className="font-display text-base sm:text-lg mb-3">6-Month Overview</h3>
          <ResponsiveContainer width="100%" height={160}>
            <BarChart data={monthlyData} barGap={2} barCategoryGap="30%">
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(26,18,8,0.06)" vertical={false}/>
              <XAxis dataKey="month" tick={{fontSize:10,fontFamily:'DM Sans',fill:'#5c4a2a'}} axisLine={false} tickLine={false}/>
              <YAxis tick={{fontSize:9,fontFamily:'DM Sans',fill:'#5c4a2a'}} axisLine={false} tickLine={false}
                tickFormatter={v=>v>=1000?`₹${(v/1000).toFixed(0)}k`:`₹${v}`} width={40}/>
              <Tooltip formatter={(v,n)=>[formatCurrency(v),n.charAt(0).toUpperCase()+n.slice(1)]} contentStyle={ttStyle}/>
              <Legend iconType="circle" iconSize={8} wrapperStyle={{fontSize:10,fontFamily:'DM Sans'}}/>
              <Bar dataKey="income"  name="Income"  fill={TYPE_COLORS.income}  radius={[3,3,0,0]}/>
              <Bar dataKey="salary"  name="Salary"  fill={TYPE_COLORS.salary}  radius={[3,3,0,0]}/>
              <Bar dataKey="expense" name="Expense" fill={TYPE_COLORS.expense} radius={[3,3,0,0]}/>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Pie chart */}
        <div className="card lg:col-span-2">
          <h3 className="font-display text-base sm:text-lg mb-3">By Category</h3>
          {breakdown.length > 0 ? (
            <ResponsiveContainer width="100%" height={160}>
              <PieChart>
                <Pie data={breakdown} cx="50%" cy="50%" innerRadius={40} outerRadius={65}
                  dataKey="value" nameKey="name" paddingAngle={3}>
                  {breakdown.map((_,i)=><Cell key={i} fill={CHART_COLORS[i%CHART_COLORS.length]}/>)}
                </Pie>
                <Tooltip formatter={v=>formatCurrency(v)} contentStyle={ttStyle}/>
                <Legend iconSize={8} iconType="circle" wrapperStyle={{fontSize:10,fontFamily:'DM Sans'}}/>
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex items-center justify-center h-40 text-ink-600/40">
              <p className="text-sm font-body">No expense data</p>
            </div>
          )}
        </div>
      </div>

      {/* Recent transactions */}
      <div className="card">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-display text-base sm:text-lg">Recent Transactions</h3>
          <button onClick={()=>setView('transactions')}
            className="text-xs sm:text-sm font-body text-gold-500 hover:text-gold-600 transition-colors">
            View all →
          </button>
        </div>
        {recent.length === 0 ? (
          <div className="text-center py-8 text-ink-600/40">
            <p className="text-sm font-body mb-3">No transactions this month.</p>
            <button onClick={()=>setShowModal(true)} className="btn-primary text-sm">Add your first</button>
          </div>
        ) : (
          <div>
            {recent.map((t,idx)=>(
              <div key={t.id} className="flex items-center justify-between py-2.5 sm:py-3 gap-2"
                style={{borderBottom:idx<recent.length-1?'1px solid rgba(26,18,8,0.07)':'none'}}>
                <div className="flex items-center gap-2 sm:gap-3 min-w-0">
                  <div className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center shrink-0
                    ${t.type==='income'?'bg-moss-500/15':'bg-rose-500/15'}`}>
                    {t.type==='income'
                      ? <TrendingUp  size={13} className="text-moss-500"/>
                      : <TrendingDown size={13} className="text-rose-500"/>}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-medium font-body text-ink-800 truncate">
                      {t.description || t.category}
                    </p>
                    <p className="text-xs text-ink-600/50 truncate">{formatDate(t.date)} · {t.category}</p>
                  </div>
                </div>
                <p className={`font-mono font-semibold text-sm shrink-0 ${t.type==='income'?'text-moss-500':'text-rose-500'}`}>
                  {t.type==='income'?'+':'-'}{formatCurrency(t.amount)}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>

      {showModal && <TransactionModal onClose={()=>setShowModal(false)}/>}
    </div>
  )
}
