import React, { useState } from 'react'
import { useExpense } from '../context/ExpenseContext'
import { formatCurrency, formatDate } from '../utils/formatters'
import SalaryModal from '../components/SalaryModal'
import ConfirmDialog from '../components/ConfirmDialog'
import MonthSelector from '../components/MonthSelector'
import { Plus, Edit2, Trash2, Wallet, Building2 } from 'lucide-react'

export default function Salary() {
  const { state, deleteSalary } = useExpense()
  const [showModal, setShowModal] = useState(false)
  const [editData,  setEditData]  = useState(null)
  const [deleteId,  setDeleteId]  = useState(null)

  const { month, year } = state.filter
  const filtered = state.salaryEntries.filter(s => {
    const d = new Date(s.date)
    return d.getMonth()===month && d.getFullYear()===year
  })
  const total = filtered.reduce((s,e)=>s+(Number(e.amount)||0), 0)
  const confirmDelete = () => { deleteSalary(deleteId); setDeleteId(null) }

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h2 className="font-display text-2xl sm:text-3xl text-ink-900">Salary</h2>
          <p className="text-xs sm:text-sm text-ink-600/60 font-body mt-0.5">Employment income tracker</p>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <MonthSelector/>
          <button onClick={()=>{setEditData(null);setShowModal(true)}}
            className="btn-primary flex items-center gap-1.5 text-sm py-2 px-3">
            <Plus size={13}/> Add Salary
          </button>
        </div>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-3 gap-2 sm:gap-3">
        {[
          { label:'Total Salary', value:formatCurrency(total), color:'text-gold-500' },
          { label:'Entries',      value:filtered.length,       color:'text-ink-800'  },
          { label:'Average',      value:filtered.length?formatCurrency(total/filtered.length):'₹0', color:'text-gold-500' },
        ].map(({label,value,color})=>(
          <div key={label} className="card p-3 sm:p-4">
            <p className="label text-ink-600/70 text-[10px] sm:text-xs">{label}</p>
            <p className={`font-display text-base xs:text-lg sm:text-2xl mt-1 ${color} truncate`}>{value}</p>
          </div>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="card text-center py-14">
          <Wallet size={32} className="text-ink-600/20 mx-auto mb-3"/>
          <p className="font-body text-ink-600/40 text-sm mb-4">No salary entries this month.</p>
          <button onClick={()=>setShowModal(true)} className="btn-primary">Add Salary</button>
        </div>
      ) : (
        <>
          {/* Desktop table */}
          <div className="card overflow-hidden p-0 hidden md:block">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[500px]">
                <thead>
                  <tr className="bg-cream-100/60" style={{borderBottom:'2px solid rgba(26,18,8,0.08)'}}>
                    <th className="text-left px-4 py-3 label">Date</th>
                    <th className="text-left px-4 py-3 label">Employer</th>
                    <th className="text-left px-4 py-3 label hidden lg:table-cell">Type</th>
                    <th className="text-left px-4 py-3 label hidden xl:table-cell">Note</th>
                    <th className="text-right px-4 py-3 label">Amount</th>
                    <th className="text-center px-4 py-3 label">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map(s=>(
                    <tr key={s.id} className="table-row">
                      <td className="px-4 py-3 whitespace-nowrap">
                        <span className="text-xs font-mono text-ink-600/70">{formatDate(s.date)}</span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <Building2 size={13} className="text-ink-600/40 shrink-0"/>
                          <span className="text-sm font-medium text-ink-800 truncate">{s.employer||'—'}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3 hidden lg:table-cell">
                        {s.category && <span className="tag tag-salary">{s.category}</span>}
                      </td>
                      <td className="px-4 py-3 hidden xl:table-cell">
                        <span className="text-sm text-ink-600/60 truncate block max-w-[160px]">{s.note||'—'}</span>
                      </td>
                      <td className="px-4 py-3 text-right whitespace-nowrap">
                        <span className="font-mono font-semibold text-gold-600 text-sm">+{formatCurrency(s.amount)}</span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center justify-center gap-1">
                          <button onClick={()=>{setEditData(s);setShowModal(true)}}
                            className="w-7 h-7 flex items-center justify-center rounded hover:bg-gold-500/15 text-ink-600/50 hover:text-gold-600 transition-colors">
                            <Edit2 size={13}/>
                          </button>
                          <button onClick={()=>setDeleteId(s.id)}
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

          {/* Mobile cards */}
          <div className="md:hidden space-y-2">
            {filtered.map(s=>(
              <div key={s.id} className="card py-3 px-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <Building2 size={14} className="text-gold-500 shrink-0"/>
                      <p className="text-sm font-semibold text-ink-800 truncate">{s.employer||'Unknown'}</p>
                    </div>
                    <p className="text-xs text-ink-600/50 mt-0.5">{formatDate(s.date)}</p>
                    <div className="flex items-center gap-2 mt-1.5">
                      {s.category && <span className="tag tag-salary">{s.category}</span>}
                      {s.note && <span className="text-xs text-ink-600/40 truncate">{s.note}</span>}
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-2 shrink-0">
                    <p className="font-mono font-bold text-sm text-gold-600">+{formatCurrency(s.amount)}</p>
                    <div className="flex gap-1">
                      <button onClick={()=>{setEditData(s);setShowModal(true)}}
                        className="w-8 h-8 flex items-center justify-center rounded-lg bg-gold-500/10 text-gold-600 active:bg-gold-500/20">
                        <Edit2 size={14}/>
                      </button>
                      <button onClick={()=>setDeleteId(s.id)}
                        className="w-8 h-8 flex items-center justify-center rounded-lg bg-rose-500/10 text-rose-500 active:bg-rose-500/20">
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

      {showModal && <SalaryModal onClose={()=>{setShowModal(false);setEditData(null)}} editData={editData}/>}
      {deleteId  && <ConfirmDialog message="Delete this salary entry?" onConfirm={confirmDelete} onCancel={()=>setDeleteId(null)}/>}
    </div>
  )
}
