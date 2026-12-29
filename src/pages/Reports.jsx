import React from 'react'
import { useExpense } from '../context/ExpenseContext'
import { formatCurrency, CHART_COLORS, TYPE_COLORS } from '../utils/formatters'
import MonthSelector from '../components/MonthSelector'
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts'

const ttStyle = { borderRadius:10, border:'2px solid #1a1208', background:'#fdfcf8', fontFamily:'DM Sans', fontSize:12 }

export default function Reports() {
  const { state, getMonthlyData, getCategoryBreakdown, getSummary } = useExpense()
  const monthlyData = getMonthlyData()
  const breakdown   = getCategoryBreakdown()
  const summary     = getSummary()

  const { month, year } = state.filter
  const monthTx = state.transactions.filter(t => {
    const d = new Date(t.date)
    return d.getMonth()===month && d.getFullYear()===year
  })

  const paymentMap = {}
  monthTx.forEach(t=>{ const p=t.paymentMethod||'Cash'; paymentMap[p]=(paymentMap[p]||0)+1 })
  const paymentData = Object.entries(paymentMap).map(([name,value])=>({name,value}))

  const daysInMonth = new Date(year, month+1, 0).getDate()
  const dailyMap = {}
  monthTx.filter(t=>t.type==='expense').forEach(t=>{
    const day = new Date(t.date).getDate()
    dailyMap[day] = (dailyMap[day]||0)+t.amount
  })
  const dailyData = Array.from({length:daysInMonth},(_,i)=>({day:i+1,amount:dailyMap[i+1]||0}))

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h2 className="font-display text-2xl sm:text-3xl text-ink-900">Reports</h2>
          <p className="text-xs sm:text-sm text-ink-600/60 font-body mt-0.5">Analytics & insights</p>
        </div>
        <MonthSelector/>
      </div>

      {/* Summary — 2x2 on mobile, 4 cols on sm+ */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3">
        {[
          { label:'Income',   value:summary.totalIncome,  color:'text-moss-500' },
          { label:'Salary',   value:summary.totalSalary,  color:'text-gold-500' },
          { label:'Expenses', value:summary.totalExpense, color:'text-rose-500' },
          { label:'Savings',  value:summary.balance,      color:summary.balance>=0?'text-moss-500':'text-rose-500' },
        ].map(({label,value,color})=>(
          <div key={label} className="card p-3 sm:p-4">
            <p className="label text-ink-600/60 text-[10px] sm:text-xs">{label}</p>
            <p className={`font-display text-base xs:text-lg sm:text-xl mt-1 ${color} truncate`}>{formatCurrency(value)}</p>
          </div>
        ))}
      </div>

      {/* 6-month area chart */}
      <div className="card">
        <h3 className="font-display text-base sm:text-lg mb-3">6-Month Trend</h3>
        <ResponsiveContainer width="100%" height={200}>
          <AreaChart data={monthlyData}>
            <defs>
              {['income','salary','expense'].map(k=>(
                <linearGradient key={k} id={`g-${k}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor={TYPE_COLORS[k]} stopOpacity={0.18}/>
                  <stop offset="95%" stopColor={TYPE_COLORS[k]} stopOpacity={0}/>
                </linearGradient>
              ))}
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(26,18,8,0.06)"/>
            <XAxis dataKey="month" tick={{fontSize:10,fontFamily:'DM Sans',fill:'#5c4a2a'}} axisLine={false} tickLine={false}/>
            <YAxis tick={{fontSize:9,fontFamily:'DM Sans',fill:'#5c4a2a'}} axisLine={false} tickLine={false}
              tickFormatter={v=>`₹${v>=1000?(v/1000).toFixed(0)+'k':v}`} width={40}/>
            <Tooltip formatter={v=>formatCurrency(v)} contentStyle={ttStyle}/>
            <Legend iconType="circle" iconSize={8} wrapperStyle={{fontSize:10,fontFamily:'DM Sans'}}/>
            <Area type="monotone" dataKey="income"  name="Income"  stroke={TYPE_COLORS.income}  fill="url(#g-income)"  strokeWidth={2} dot={{r:3}}/>
            <Area type="monotone" dataKey="salary"  name="Salary"  stroke={TYPE_COLORS.salary}  fill="url(#g-salary)"  strokeWidth={2} dot={{r:3}}/>
            <Area type="monotone" dataKey="expense" name="Expense" stroke={TYPE_COLORS.expense} fill="url(#g-expense)" strokeWidth={2} dot={{r:3}}/>
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Daily + Payment — stack on mobile, side-by-side on lg+ */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 sm:gap-4">
        <div className="card lg:col-span-2">
          <h3 className="font-display text-base sm:text-lg mb-3">Daily Spending</h3>
          <ResponsiveContainer width="100%" height={150}>
            <BarChart data={dailyData} barSize={5}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(26,18,8,0.06)" vertical={false}/>
              <XAxis dataKey="day" tick={{fontSize:9,fontFamily:'DM Sans',fill:'#5c4a2a'}} axisLine={false} tickLine={false}
                tickFormatter={v=>v%5===0||v===1?v:''}/>
              <YAxis tick={{fontSize:9,fontFamily:'DM Sans',fill:'#5c4a2a'}} axisLine={false} tickLine={false}
                tickFormatter={v=>`₹${v>=1000?(v/1000).toFixed(0)+'k':v}`} width={40}/>
              <Tooltip formatter={v=>formatCurrency(v)} labelFormatter={l=>`Day ${l}`} contentStyle={ttStyle}/>
              <Bar dataKey="amount" name="Spent" fill={TYPE_COLORS.expense} radius={[3,3,0,0]}/>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="card">
          <h3 className="font-display text-base sm:text-lg mb-3">Payment Methods</h3>
          {paymentData.length>0 ? (
            <ResponsiveContainer width="100%" height={150}>
              <PieChart>
                <Pie data={paymentData} cx="50%" cy="50%" outerRadius={60} dataKey="value" nameKey="name" paddingAngle={3}>
                  {paymentData.map((_,i)=><Cell key={i} fill={CHART_COLORS[i%CHART_COLORS.length]}/>)}
                </Pie>
                <Tooltip contentStyle={ttStyle}/>
                <Legend iconSize={8} iconType="circle" wrapperStyle={{fontSize:10,fontFamily:'DM Sans'}}/>
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex items-center justify-center h-32 text-ink-600/30 text-sm font-body">No data</div>
          )}
        </div>
      </div>

      {/* Category breakdown */}
      <div className="card">
        <h3 className="font-display text-base sm:text-lg mb-4">Category Breakdown</h3>
        {breakdown.length===0 ? (
          <p className="text-ink-600/40 text-sm font-body py-4 text-center">No expense data this month</p>
        ) : (
          <div className="space-y-3">
            {breakdown.map((item,i)=>{
              const pct = summary.totalExpense>0?(item.value/summary.totalExpense)*100:0
              return (
                <div key={item.name}>
                  <div className="flex items-center justify-between mb-1 gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <div className="w-2 h-2 rounded-full shrink-0" style={{background:CHART_COLORS[i%CHART_COLORS.length]}}/>
                      <span className="text-sm font-medium font-body text-ink-800 truncate">{item.name}</span>
                    </div>
                    <div className="flex items-center gap-2 xs:gap-4 shrink-0">
                      <span className="text-xs text-ink-600/50">{pct.toFixed(1)}%</span>
                      <span className="text-sm font-mono font-semibold text-rose-500 whitespace-nowrap">{formatCurrency(item.value)}</span>
                    </div>
                  </div>
                  <div className="progress-bar">
                    <div className="progress-fill" style={{width:`${pct}%`,background:CHART_COLORS[i%CHART_COLORS.length]}}/>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
