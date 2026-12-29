import React, { useState, useEffect } from 'react'
import { useExpense } from '../context/ExpenseContext'
import { X, Plus, Save } from 'lucide-react'

const EMPTY = { amount:'', category:'', date:new Date().toISOString().split('T')[0], employer:'', note:'' }

export default function SalaryModal({ onClose, editData }) {
  const { addSalary, updateSalary, CATEGORIES } = useExpense()
  const [form,   setForm]   = useState(editData || EMPTY)
  const [errors, setErrors] = useState({})

  useEffect(() => { if (editData) setForm(editData) }, [editData])

  const validate = () => {
    const e = {}
    if (!form.amount || isNaN(form.amount) || Number(form.amount)<=0) e.amount='Enter valid amount'
    if (!form.date) e.date='Select a date'
    setErrors(e); return Object.keys(e).length===0
  }

  const submit = () => {
    if (!validate()) return
    const data = { ...form, amount:parseFloat(form.amount), type:'salary' }
    editData ? updateSalary(data) : addSalary(data)
    onClose()
  }

  const set = (k,v) => setForm(f=>({...f,[k]:v}))

  return (
    <div className="modal-overlay" onClick={e=>e.target===e.currentTarget&&onClose()}>
      <div className="modal-content flex flex-col">
        <div className="flex items-center justify-between px-4 sm:px-5 py-4 border-b-2 border-ink-800/10 shrink-0">
          <h2 className="font-display text-lg sm:text-xl">{editData?'Edit Salary':'Add Salary'}</h2>
          <button onClick={onClose} className="btn-icon"><X size={18}/></button>
        </div>

        <div className="overflow-y-auto flex-1 px-4 sm:px-5 py-4 space-y-3">
          <div>
            <label className="label">Amount (₹)</label>
            <input type="number" inputMode="decimal" className={`input-field ${errors.amount?'border-rose-500':''}`}
              placeholder="0.00" value={form.amount} onChange={e=>set('amount',e.target.value)} />
            {errors.amount && <p className="text-rose-500 text-xs mt-1">{errors.amount}</p>}
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="label">Type</label>
              <select className="select-field" value={form.category} onChange={e=>set('category',e.target.value)}>
                <option value="">Select type</option>
                {CATEGORIES.salary.map(c=><option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="label">Date Received</label>
              <input type="date" className={`input-field ${errors.date?'border-rose-500':''}`}
                value={form.date} onChange={e=>set('date',e.target.value)} />
              {errors.date && <p className="text-rose-500 text-xs mt-1">{errors.date}</p>}
            </div>
          </div>

          <div>
            <label className="label">Employer / Source</label>
            <input type="text" className="input-field" placeholder="Company or employer name"
              value={form.employer} onChange={e=>set('employer',e.target.value)} />
          </div>

          <div>
            <label className="label">Note</label>
            <textarea className="input-field resize-none" rows={2} placeholder="Additional notes…"
              value={form.note} onChange={e=>set('note',e.target.value)} />
          </div>
        </div>

        <div className="flex gap-3 px-4 sm:px-5 py-4 border-t-2 border-ink-800/10 shrink-0">
          <button onClick={onClose} className="btn-secondary flex-1">Cancel</button>
          <button onClick={submit}  className="btn-primary  flex-1 flex items-center justify-center gap-2">
            {editData ? <><Save size={14}/>Save</> : <><Plus size={14}/>Add Salary</>}
          </button>
        </div>
      </div>
    </div>
  )
}
