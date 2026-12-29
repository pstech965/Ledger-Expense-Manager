import React, { useState } from 'react'
import { useExpense } from '../context/ExpenseContext'
import { formatCurrency, formatDate } from '../utils/formatters'
import TransactionModal from '../components/TransactionModal'
import ConfirmDialog from '../components/ConfirmDialog'
import MonthSelector from '../components/MonthSelector'
import { Plus, Search, Edit2, Trash2, Filter, X, TrendingUp, TrendingDown, CreditCard } from 'lucide-react'

export default function Transactions() {
  const { state, getFilteredTransactions, deleteTransaction, setFilter, setSearch, CATEGORIES } = useExpense()
  const [showModal,   setShowModal]   = useState(false)
  const [editData,    setEditData]    = useState(null)
  const [deleteId,    setDeleteId]    = useState(null)
  const [showFilters, setShowFilters] = useState(false)

  const transactions  = getFilteredTransactions()
  const allCategories = [...new Set([...CATEGORIES.income, ...CATEGORIES.expense])]

  const handleEdit    = t  => { setEditData(t); setShowModal(true) }
  const confirmDelete = () => { deleteTransaction(deleteId); setDeleteId(null) }

  return (
    <div className="page">
      {/* Header */}
      <div className="page-header">
        <div>
          <h2 className="font-display text-2xl sm:text-3xl text-ink-900">Transactions</h2>
          <p className="text-xs sm:text-sm text-ink-600/60 font-body mt-0.5">{transactions.length} entries</p>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <MonthSelector/>
          <button onClick={()=>setShowFilters(f=>!f)}
            className={`btn-secondary flex items-center gap-1.5 text-sm py-2 px-3 ${showFilters?'bg-ink-800 text-cream-50 border-ink-800':''}`}>
            <Filter size={13}/> Filters
          </button>
          <button onClick={()=>{setEditData(null);setShowModal(true)}}
            className="btn-primary flex items-center gap-1.5 text-sm py-2 px-3">
            <Plus size={13}/> Add
          </button>
        </div>
      </div>

      {/* Search + Filters */}
      <div className="card space-y-3">
        <div className="relative">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-600/40"/>
          <input type="text" className="input-field pl-9 pr-8" placeholder="Search transactions…"
            value={state.searchQuery} onChange={e=>setSearch(e.target.value)}/>
          {state.searchQuery && (
            <button onClick={()=>setSearch('')} className="absolute right-2.5 top-1/2 -translate-y-1/2 btn-icon w-6 h-6">
              <X size={12}/>
            </button>
          )}
        </div>
        {showFilters && (
          <div className="grid grid-cols-2 gap-3 pt-2 border-t border-ink-800/10 animate-slide-in">
            <div>
              <label className="label">Type</label>
              <select className="select-field" value={state.filter.type} onChange={e=>setFilter({type:e.target.value})}>
                <option value="all">All Types</option>
                <option value="income">Income</option>
                <option value="expense">Expense</option>
              </select>
            </div>
            <div>
              <label className="label">Category</label>
              <select className="select-field" value={state.filter.category} onChange={e=>setFilter({category:e.target.value})}>
                <option value="">All Categories</option>
                {allCategories.map(c=><option key={c} value={c}>{c}</option>)}
              </select>
            </div>
          </div>
        )}
      </div>

      {transactions.length === 0 ? (
        <div className="card text-center py-14">
          <p className="font-body text-ink-600/40 text-sm mb-4">No transactions found.</p>
          <button onClick={()=>setShowModal(true)} className="btn-primary">Add Transaction</button>
        </div>
      ) : (
        <>
          {/* Desktop Table — hidden on mobile */}
          <div className="card overflow-hidden p-0 hidden md:block">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px]">
                <thead>
                  <tr className="bg-cream-100/60" style={{borderBottom:'2px solid rgba(26,18,8,0.08)'}}>
                    <th className="text-left px-4 py-3 label">Date</th>
                    <th className="text-left px-4 py-3 label">Description</th>
                    <th className="text-left px-4 py-3 label hidden lg:table-cell">Category</th>
                    <th className="text-left px-4 py-3 label hidden xl:table-cell">Payment</th>
                    <th className="text-left px-4 py-3 label">Type</th>
                    <th className="text-right px-4 py-3 label">Amount</th>
                    <th className="text-center px-4 py-3 label">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {transactions.map(t=>(
                    <tr key={t.id} className="table-row">
                      <td className="px-4 py-3 whitespace-nowrap">
                        <span className="text-xs font-mono text-ink-600/70">{formatDate(t.date)}</span>
                      </td>
                      <td className="px-4 py-3">
                        <p className="text-sm font-medium text-ink-800 truncate max-w-[160px]">{t.description||'—'}</p>
                        {t.tags && <p className="text-xs text-ink-600/40 truncate">{t.tags}</p>}
                      </td>
                      <td className="px-4 py-3 hidden lg:table-cell">
                        <span className={`tag ${t.type==='income'?'tag-income':'tag-expense'}`}>{t.category}</span>
                      </td>
                      <td className="px-4 py-3 hidden xl:table-cell">
                        <div className="flex items-center gap-1">
                          <CreditCard size={11} className="text-ink-600/40"/>
                          <span className="text-xs text-ink-600/60">{t.paymentMethod||'Cash'}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1">
                          {t.type==='income'
                            ? <TrendingUp  size={13} className="text-moss-500"/>
                            : <TrendingDown size={13} className="text-rose-500"/>}
                          <span className={`text-xs font-medium capitalize hidden lg:inline ${t.type==='income'?'text-moss-500':'text-rose-500'}`}>{t.type}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-right whitespace-nowrap">
                        <span className={`font-mono font-semibold text-sm ${t.type==='income'?'text-moss-500':'text-rose-500'}`}>
                          {t.type==='income'?'+':'-'}{formatCurrency(t.amount)}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center justify-center gap-1">
                          <button onClick={()=>handleEdit(t)}
                            className="w-7 h-7 flex items-center justify-center rounded hover:bg-gold-500/15 text-ink-600/50 hover:text-gold-600 transition-colors">
                            <Edit2 size={13}/>
                          </button>
                          <button onClick={()=>setDeleteId(t.id)}
                            className="w-7 h-7 flex items-center justify-center rounded hover:bg-rose-500/15 text-ink-600/50 hover:text-rose-500 transition-colors">
                            <Trash2 size={13}/>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Mobile Cards — visible only on mobile/tablet */}
          <div className="md:hidden space-y-2">
            {transactions.map(t=>(
              <div key={t.id} className="card py-3 px-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3 min-w-0 flex-1">
                    <div className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 mt-0.5
                      ${t.type==='income'?'bg-moss-500/15':'bg-rose-500/15'}`}>
                      {t.type==='income'
                        ? <TrendingUp  size={15} className="text-moss-500"/>
                        : <TrendingDown size={15} className="text-rose-500"/>}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold text-ink-800 truncate">{t.description||t.category}</p>
                      <p className="text-xs text-ink-600/50 mt-0.5">{formatDate(t.date)}</p>
                      <div className="flex items-center gap-2 mt-1.5 flex-wrap">
                        <span className={`tag ${t.type==='income'?'tag-income':'tag-expense'}`}>{t.category}</span>
                        <span className="text-xs text-ink-600/40 flex items-center gap-1">
                          <CreditCard size={10}/> {t.paymentMethod||'Cash'}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-2 shrink-0">
                    <p className={`font-mono font-bold text-sm ${t.type==='income'?'text-moss-500':'text-rose-500'}`}>
                      {t.type==='income'?'+':'-'}{formatCurrency(t.amount)}
                    </p>
                    <div className="flex gap-1">
                      <button onClick={()=>handleEdit(t)}
                        className="w-8 h-8 flex items-center justify-center rounded-lg bg-gold-500/10 text-gold-600 active:bg-gold-500/20 transition-colors">
                        <Edit2 size={14}/>
                      </button>
                      <button onClick={()=>setDeleteId(t.id)}
                        className="w-8 h-8 flex items-center justify-center rounded-lg bg-rose-500/10 text-rose-500 active:bg-rose-500/20 transition-colors">
                        <Trash2 size={14}/>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {showModal && <TransactionModal onClose={()=>{setShowModal(false);setEditData(null)}} editData={editData}/>}
      {deleteId  && <ConfirmDialog message="Delete this transaction permanently?" onConfirm={confirmDelete} onCancel={()=>setDeleteId(null)}/>}
    </div>
  )
}
