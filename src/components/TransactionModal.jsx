import React, { useState, useEffect } from 'react'
import { useExpense } from '../context/ExpenseContext'
import { X, Plus, Save } from 'lucide-react'

const PAYMENT_METHODS = ['Cash','UPI','Credit Card','Debit Card','Bank Transfer','Cheque','Other']
const EMPTY = {
  type:'expense', amount:'', category:'', description:'',
  date: new Date().toISOString().split('T')[0],
  paymentMethod:'Cash', tags:'', note:'',
}

export default function TransactionModal({ onClose, editData }) {
  const { addTransaction, updateTransaction, CATEGORIES } = useExpense()
  const [form,   setForm]   = useState(editData || EMPTY)
  const [errors, setErrors] = useState({})

  useEffect(() => { if (editData) setForm(editData) }, [editData])

  const validate = () => {
    const e = {}
    if (!form.amount || isNaN(form.amount) || Number(form.amount)<=0) e.amount='Enter a valid amount'
    if (!form.category) e.category='Select a category'
    if (!form.date)     e.date='Select a date'
    setErrors(e); return Object.keys(e).length===0
  }

  const submit = () => {
    if (!validate()) return
    const data = { ...form, amount: parseFloat(form.amount) }
    editData ? updateTransaction(data) : addTransaction(data)
    onClose()
  }

  const set = (k,v) => { setForm(f=>({...f,[k]:v})); if(errors[k]) setErrors(e=>({...e,[k]:''})) }

  return (
    <div className="modal-overlay" onClick={e=>e.target===e.currentTarget&&onClose()}>
      <div className="modal-content flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-4 sm:px-5 py-4 border-b-2 border-ink-800/10 shrink-0">
          <h2 className="font-display text-lg sm:text-xl text-ink-900">
            {editData ? 'Edit Transaction' : 'New Transaction'}
          </h2>
          <button onClick={onClose} className="btn-icon"><X size={18}/></button>
        </div>

        {/* Body */}
        <div className="overflow-y-auto flex-1 px-4 sm:px-5 py-4 space-y-3">
          {/* Type toggle */}
          <div>
            <label className="label">Type</label>
            <div className="grid grid-cols-2 gap-2">
              {['income','expense'].map(t=>(
                <button key={t} onClick={()=>{set('type',t);set('category','')}}
                  className={`py-2.5 rounded-xl border-2 text-sm font-medium capitalize transition-all
                    ${form.type===t
                      ? t==='income'?'bg-moss-500 text-white border-moss-500':'bg-rose-500 text-white border-rose-500'
                      : 'border-ink-800/20 text-ink-600 hover:border-ink-800/40 active:border-ink-800/40'}`}>
                  {t}
                </button>
              ))}
            </div>
          </div>

          {/* Amount */}
          <div>
            <label className="label">Amount (₹)</label>
            <input type="number" inputMode="decimal" className={`input-field ${errors.amount?'border-rose-500':''}`}
              placeholder="0.00" value={form.amount} onChange={e=>set('amount',e.target.value)} />
            {errors.amount && <p className="text-rose-500 text-xs mt-1">{errors.amount}</p>}
          </div>

          {/* Category */}
          <div>
            <label className="label">Category</label>
            <select className={`select-field ${errors.category?'border-rose-500':''}`}
              value={form.category} onChange={e=>set('category',e.target.value)}>
              <option value="">Select category</option>
              {(CATEGORIES[form.type]||[]).map(c=><option key={c} value={c}>{c}</option>)}
            </select>
            {errors.category && <p className="text-rose-500 text-xs mt-1">{errors.category}</p>}
          </div>

          {/* Date + Payment */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="label">Date</label>
              <input type="date" className={`input-field ${errors.date?'border-rose-500':''}`}
                value={form.date} onChange={e=>set('date',e.target.value)} />
              {errors.date && <p className="text-rose-500 text-xs mt-1">{errors.date}</p>}
            </div>
            <div>
              <label className="label">Payment</label>
              <select className="select-field" value={form.paymentMethod} onChange={e=>set('paymentMethod',e.target.value)}>
                {PAYMENT_METHODS.map(m=><option key={m} value={m}>{m}</option>)}
              </select>
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="label">Description</label>
            <input type="text" className="input-field" placeholder="Brief description…"
              value={form.description} onChange={e=>set('description',e.target.value)} />
          </div>

          {/* Tags */}
          <div>
            <label className="label">Tags <span className="normal-case font-normal text-ink-600/40">(comma-separated)</span></label>
            <input type="text" className="input-field" placeholder="food, work, personal"
              value={form.tags} onChange={e=>set('tags',e.target.value)} />
          </div>

          {/* Note */}
          <div>
            <label className="label">Note</label>
            <textarea className="input-field resize-none" rows={2} placeholder="Additional notes…"
              value={form.note} onChange={e=>set('note',e.target.value)} />
          </div>
        </div>

        {/* Footer */}
        <div className="flex gap-3 px-4 sm:px-5 py-4 border-t-2 border-ink-800/10 shrink-0">
          <button onClick={onClose} className="btn-secondary flex-1">Cancel</button>
          <button onClick={submit}  className="btn-primary  flex-1 flex items-center justify-center gap-2">
            {editData ? <><Save size={14}/>Save Changes</> : <><Plus size={14}/>Add Transaction</>}
          </button>
        </div>
      </div>
    </div>
  )
}
