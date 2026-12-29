import React, { createContext, useContext, useReducer, useEffect } from 'react'

export const CATEGORIES = {
  income:  ['Freelance', 'Investment', 'Gift', 'Bonus', 'Side Business', 'Other Income'],
  expense: ['Food & Dining', 'Transport', 'Housing', 'Healthcare', 'Entertainment',
            'Shopping', 'Education', 'Utilities', 'Travel', 'Personal Care', 'Other'],
  salary:  ['Monthly Salary', 'Contract Pay', 'Part-time', 'Commission'],
}

// ─── Seed data (runs ONLY when localStorage is empty) ────────────────────────
function buildSeedData() {
  const now = new Date()
  const y   = now.getFullYear()
  const m   = now.getMonth()   // 0-indexed

  const iso = (day, moOffset = 0) => {
    const dt = new Date(y, m + moOffset, day)
    const yy = dt.getFullYear()
    const mm = String(dt.getMonth() + 1).padStart(2, '0')
    const dd = String(dt.getDate()).padStart(2, '0')
    return `${yy}-${mm}-${dd}`
  }

  const transactions = [
    // ── Current month expenses
    { id:'s-ex-01', type:'expense', amount:3500,  category:'Food & Dining',  description:'Groceries & vegetables',  date:iso(3),     paymentMethod:'UPI',           tags:'food,daily',    note:'' },
    { id:'s-ex-02', type:'expense', amount:1200,  category:'Transport',      description:'Monthly commute pass',    date:iso(1),     paymentMethod:'Debit Card',    tags:'transport',     note:'' },
    { id:'s-ex-03', type:'expense', amount:8000,  category:'Housing',        description:'Rent payment',            date:iso(1),     paymentMethod:'Bank Transfer', tags:'rent',          note:'' },
    { id:'s-ex-04', type:'expense', amount:650,   category:'Entertainment',  description:'Netflix + Spotify',       date:iso(5),     paymentMethod:'Credit Card',   tags:'subscription',  note:'' },
    { id:'s-ex-05', type:'expense', amount:2100,  category:'Shopping',       description:'New shoes & accessories', date:iso(8),     paymentMethod:'Credit Card',   tags:'clothing',      note:'' },
    { id:'s-ex-06', type:'expense', amount:900,   category:'Utilities',      description:'Electricity bill',        date:iso(7),     paymentMethod:'UPI',           tags:'bills',         note:'' },
    { id:'s-ex-07', type:'expense', amount:450,   category:'Healthcare',     description:'Pharmacy',                date:iso(10),    paymentMethod:'Cash',          tags:'health',        note:'' },
    { id:'s-ex-08', type:'expense', amount:1800,  category:'Food & Dining',  description:'Restaurant dinner',       date:iso(12),    paymentMethod:'UPI',           tags:'dining,social', note:'' },
    { id:'s-ex-09', type:'expense', amount:3200,  category:'Education',      description:'Online course fee',       date:iso(6),     paymentMethod:'Credit Card',   tags:'learning',      note:'' },
    { id:'s-ex-10', type:'expense', amount:560,   category:'Personal Care',  description:'Haircut & grooming',      date:iso(9),     paymentMethod:'Cash',          tags:'grooming',      note:'' },
    // ── Current month income
    { id:'s-in-01', type:'income',  amount:15000, category:'Freelance',      description:'Web dev project payment', date:iso(4),     paymentMethod:'Bank Transfer', tags:'freelance',     note:'' },
    { id:'s-in-02', type:'income',  amount:4500,  category:'Investment',     description:'Mutual fund returns',     date:iso(2),     paymentMethod:'Bank Transfer', tags:'investment',    note:'' },
    // ── Previous months for charts
    { id:'s-pm-01', type:'expense', amount:19800, category:'Food & Dining',  description:'Monthly food expenses',   date:iso(15,-1), paymentMethod:'Cash',          tags:'', note:'' },
    { id:'s-pm-02', type:'expense', amount:6500,  category:'Transport',      description:'Transport & fuel',        date:iso(10,-1), paymentMethod:'UPI',           tags:'', note:'' },
    { id:'s-pm-03', type:'income',  amount:12000, category:'Freelance',      description:'Client payment',          date:iso(10,-1), paymentMethod:'Bank Transfer', tags:'', note:'' },
    { id:'s-pm-04', type:'expense', amount:17200, category:'Shopping',       description:'Various purchases',       date:iso(15,-2), paymentMethod:'Credit Card',   tags:'', note:'' },
    { id:'s-pm-05', type:'income',  amount:8000,  category:'Bonus',          description:'Quarterly bonus',         date:iso(10,-2), paymentMethod:'Bank Transfer', tags:'', note:'' },
    { id:'s-pm-06', type:'expense', amount:5200,  category:'Entertainment',  description:'Events & outings',        date:iso(20,-2), paymentMethod:'Cash',          tags:'', note:'' },
    { id:'s-pm-07', type:'expense', amount:21000, category:'Travel',         description:'Weekend trip expenses',   date:iso(15,-3), paymentMethod:'Credit Card',   tags:'', note:'' },
    { id:'s-pm-08', type:'income',  amount:6000,  category:'Side Business',  description:'Product sales',           date:iso(10,-3), paymentMethod:'UPI',           tags:'', note:'' },
    { id:'s-pm-09', type:'expense', amount:14500, category:'Housing',        description:'Rent + maintenance',      date:iso(15,-4), paymentMethod:'Bank Transfer', tags:'', note:'' },
    { id:'s-pm-10', type:'expense', amount:3800,  category:'Utilities',      description:'Utilities bundle',        date:iso(8,-4),  paymentMethod:'UPI',           tags:'', note:'' },
    { id:'s-pm-11', type:'expense', amount:9300,  category:'Healthcare',     description:'Annual medical checkup',  date:iso(15,-5), paymentMethod:'Cash',          tags:'', note:'' },
    { id:'s-pm-12', type:'income',  amount:5000,  category:'Investment',     description:'Dividend payout',         date:iso(20,-5), paymentMethod:'Bank Transfer', tags:'', note:'' },
  ].map(t => ({ ...t, createdAt: new Date().toISOString() }))

  const salaryEntries = [
    { id:'s-sal-1', amount:55000, category:'Monthly Salary', employer:'TechCorp Pvt Ltd',   date:iso(1,  0), note:'Current month salary' },
    { id:'s-sal-2', amount:55000, category:'Monthly Salary', employer:'TechCorp Pvt Ltd',   date:iso(1, -1), note:'Previous month salary' },
    { id:'s-sal-3', amount:52000, category:'Monthly Salary', employer:'TechCorp Pvt Ltd',   date:iso(1, -2), note:'Month -2 salary' },
    { id:'s-sal-4', amount:52000, category:'Monthly Salary', employer:'TechCorp Pvt Ltd',   date:iso(1, -3), note:'Month -3 salary' },
    { id:'s-sal-5', amount:50000, category:'Monthly Salary', employer:'TechCorp Pvt Ltd',   date:iso(1, -4), note:'Month -4 salary' },
    { id:'s-sal-6', amount:50000, category:'Monthly Salary', employer:'TechCorp Pvt Ltd',   date:iso(1, -5), note:'Month -5 salary' },
    { id:'s-sal-7', amount:5000,  category:'Part-time',      employer:'Freelance Tutoring', date:iso(15, 0), note:'Part-time tutoring' },
  ].map(s => ({ ...s, type:'salary', createdAt: new Date().toISOString() }))

  const budget = {
    'Food & Dining':  6000,
    'Transport':      2000,
    'Housing':       10000,
    'Entertainment':  1500,
    'Shopping':       4000,
    'Utilities':      1200,
    'Healthcare':     2000,
    'Education':      5000,
    'Travel':         8000,
    'Personal Care':  1000,
    'Other':          2000,
  }

  return { transactions, salaryEntries, budget }
}

// ─── Persistence key ──────────────────────────────────────────────────────────
const STORAGE_KEY = 'ledger_app_v3'

const DEFAULT_FILTER = {
  month:    new Date().getMonth(),
  year:     new Date().getFullYear(),
  type:     'all',
  category: '',
}

const BASE_STATE = {
  transactions:  [],
  salaryEntries: [],
  budget:        {},
  view:          'dashboard',
  filter:        DEFAULT_FILTER,
  searchQuery:   '',
}

function loadState() {
  // Clear any legacy storage keys from older versions
  try { localStorage.removeItem('ledger_state') }    catch (_) {}
  try { localStorage.removeItem('ledger_v2_state') } catch (_) {}

  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      const parsed = JSON.parse(raw)
      // Validate that it has real data before trusting it
      if (parsed && Array.isArray(parsed.transactions)) {
        return {
          ...BASE_STATE,
          ...parsed,
          view:   'dashboard',
          filter: { ...DEFAULT_FILTER, ...(parsed.filter ?? {}) },
        }
      }
    }
  } catch (err) {
    console.warn('Could not load saved state, resetting.', err)
  }

  // First visit → seed data
  const seed = buildSeedData()
  return {
    ...BASE_STATE,
    transactions:  seed.transactions,
    salaryEntries: seed.salaryEntries,
    budget:        seed.budget,
  }
}

// ─── Reducer ──────────────────────────────────────────────────────────────────
function reducer(state, action) {
  switch (action.type) {
    case 'ADD_TRANSACTION':
      return { ...state, transactions: [action.payload, ...state.transactions] }
    case 'UPDATE_TRANSACTION':
      return { ...state, transactions: state.transactions.map(t => t.id === action.payload.id ? action.payload : t) }
    case 'DELETE_TRANSACTION':
      return { ...state, transactions: state.transactions.filter(t => t.id !== action.payload) }

    case 'ADD_SALARY':
      return { ...state, salaryEntries: [action.payload, ...state.salaryEntries] }
    case 'UPDATE_SALARY':
      return { ...state, salaryEntries: state.salaryEntries.map(s => s.id === action.payload.id ? action.payload : s) }
    case 'DELETE_SALARY':
      return { ...state, salaryEntries: state.salaryEntries.filter(s => s.id !== action.payload) }

    case 'SET_VIEW':   return { ...state, view: action.payload }
    case 'SET_FILTER': return { ...state, filter: { ...state.filter, ...action.payload } }
    case 'SET_SEARCH': return { ...state, searchQuery: action.payload }
    case 'SET_BUDGET': return { ...state, budget: { ...state.budget, [action.payload.category]: action.payload.amount } }

    case 'CLEAR_ALL':
      try { localStorage.removeItem(STORAGE_KEY) } catch (_) {}
      return { ...BASE_STATE }

    default: return state
  }
}

// ─── Provider ─────────────────────────────────────────────────────────────────
const ExpenseContext = createContext(null)

export function ExpenseProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, null, loadState)

  useEffect(() => {
    const { view, ...toSave } = state
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(toSave)) }
    catch (err) { console.warn('Could not save state', err) }
  }, [state])

  // ── Action creators ──────────────────────────────────────────────────────
  const addTransaction    = data => dispatch({ type:'ADD_TRANSACTION',    payload:{ id:crypto.randomUUID(), createdAt:new Date().toISOString(), ...data } })
  const updateTransaction = data => dispatch({ type:'UPDATE_TRANSACTION', payload:data })
  const deleteTransaction = id   => dispatch({ type:'DELETE_TRANSACTION', payload:id })

  const addSalary    = data => dispatch({ type:'ADD_SALARY',    payload:{ id:crypto.randomUUID(), createdAt:new Date().toISOString(), type:'salary', ...data } })
  const updateSalary = data => dispatch({ type:'UPDATE_SALARY', payload:data })
  const deleteSalary = id   => dispatch({ type:'DELETE_SALARY', payload:id })

  const setView   = v                  => dispatch({ type:'SET_VIEW',   payload:v })
  const setFilter = f                  => dispatch({ type:'SET_FILTER', payload:f })
  const setSearch = q                  => dispatch({ type:'SET_SEARCH', payload:q })
  const setBudget = (category, amount) => dispatch({ type:'SET_BUDGET', payload:{ category, amount } })

  // ── Pure helpers ─────────────────────────────────────────────────────────
  const inMonth = (dateStr, month, year) => {
    const d = new Date(dateStr)
    return !isNaN(d.getTime()) && d.getMonth() === month && d.getFullYear() === year
  }

  // ── Selectors ────────────────────────────────────────────────────────────
  const getFilteredTransactions = () => {
    const { month, year, type, category } = state.filter
    const q = (state.searchQuery || '').toLowerCase().trim()
    return state.transactions.filter(t => {
      if (!inMonth(t.date, month, year)) return false
      if (type !== 'all' && t.type !== type) return false
      if (category && t.category !== category) return false
      if (q && ![(t.description||''), (t.category||''), (t.tags||'')].some(s => s.toLowerCase().includes(q))) return false
      return true
    })
  }

  const getSummary = () => {
    const { month, year } = state.filter
    const monthTx  = state.transactions.filter(t => inMonth(t.date, month, year))
    const monthSal = state.salaryEntries.filter(s => inMonth(s.date, month, year))

    const totalExpense = monthTx.filter(t => t.type==='expense').reduce((s,t) => s+(Number(t.amount)||0), 0)
    const totalIncome  = monthTx.filter(t => t.type==='income' ).reduce((s,t) => s+(Number(t.amount)||0), 0)
    const totalSalary  = monthSal.reduce((s,e) => s+(Number(e.amount)||0), 0)
    const totalIn      = totalIncome + totalSalary
    const balance      = totalIn - totalExpense

    return { totalExpense, totalIncome, totalSalary, totalIn, balance }
  }

  const getMonthlyData = () => {
    const now = new Date()
    return Array.from({ length: 6 }, (_, i) => {
      const ref  = new Date(now.getFullYear(), now.getMonth() - (5 - i), 1)
      const mo   = ref.getMonth()
      const yr   = ref.getFullYear()
      const txs  = state.transactions.filter(t => inMonth(t.date, mo, yr))
      const sals = state.salaryEntries.filter(s => inMonth(s.date, mo, yr))
      return {
        month:   ref.toLocaleString('default', { month: 'short' }),
        income:  txs.filter(t => t.type==='income' ).reduce((s,t)=>s+(Number(t.amount)||0), 0),
        expense: txs.filter(t => t.type==='expense').reduce((s,t)=>s+(Number(t.amount)||0), 0),
        salary:  sals.reduce((s,e)=>s+(Number(e.amount)||0), 0),
      }
    })
  }

  const getCategoryBreakdown = () => {
    const { month, year } = state.filter
    const map = {}
    state.transactions
      .filter(t => t.type==='expense' && inMonth(t.date, month, year))
      .forEach(t => { map[t.category] = (map[t.category]||0) + (Number(t.amount)||0) })
    return Object.entries(map).map(([name,value])=>({name,value})).sort((a,b)=>b.value-a.value)
  }

  return (
    <ExpenseContext.Provider value={{
      state,
      CATEGORIES,
      addTransaction, updateTransaction, deleteTransaction,
      addSalary, updateSalary, deleteSalary,
      setView, setFilter, setSearch, setBudget,
      getFilteredTransactions,
      getSummary,
      getMonthlyData,
      getCategoryBreakdown,
    }}>
      {children}
    </ExpenseContext.Provider>
  )
}

export const useExpense = () => {
  const ctx = useContext(ExpenseContext)
  if (!ctx) throw new Error('useExpense must be used within ExpenseProvider')
  return ctx
}
