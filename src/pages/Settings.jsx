import React, { useState } from 'react'
import { useExpense } from '../context/ExpenseContext'
import ConfirmDialog from '../components/ConfirmDialog'
import { Download, Upload, Trash2, Shield, Database, Info } from 'lucide-react'

export default function Settings() {
  const { state } = useExpense()
  const [showClear, setShowClear] = useState(false)
  const [imported,  setImported]  = useState(false)

  const handleExport = () => {
    const data = { exportedAt:new Date().toISOString(), transactions:state.transactions, salaryEntries:state.salaryEntries, budget:state.budget }
    const blob = new Blob([JSON.stringify(data,null,2)],{type:'application/json'})
    const url  = URL.createObjectURL(blob)
    const a    = document.createElement('a')
    a.href=url; a.download=`ledger-backup-${new Date().toISOString().split('T')[0]}.json`; a.click()
    URL.revokeObjectURL(url)
  }

  const handleImport = e => {
    const file=e.target.files?.[0]; if(!file) return
    const reader=new FileReader()
    reader.onload=ev=>{
      try {
        const data=JSON.parse(ev.target.result)
        if(data.transactions){
          localStorage.setItem('ledger_app_v3',JSON.stringify({
            transactions:data.transactions||[], salaryEntries:data.salaryEntries||[], budget:data.budget||{}, filter:state.filter
          }))
          setImported(true)
          setTimeout(()=>window.location.reload(),800)
        }
      } catch { alert('Invalid backup file.') }
    }
    reader.readAsText(file)
  }

  const handleClear = () => { localStorage.removeItem('ledger_app_v3'); window.location.reload() }

  const Section = ({icon:Icon, title, children}) => (
    <div className="card">
      <div className="flex items-center gap-2 mb-4">
        <Icon size={15} className="text-ink-600/60 shrink-0"/>
        <h3 className="font-display text-base">{title}</h3>
      </div>
      {children}
    </div>
  )

  return (
    <div className="page">
      <div>
        <h2 className="font-display text-2xl sm:text-3xl text-ink-900">Settings</h2>
        <p className="text-xs sm:text-sm text-ink-600/60 font-body mt-0.5">Manage data and preferences</p>
      </div>

      <div className="max-w-xl space-y-3 sm:space-y-4">
        <Section icon={Database} title="Data Overview">
          <div className="grid grid-cols-3 gap-2 sm:gap-3 text-center">
            {[
              { label:'Transactions',   value:state.transactions.length },
              { label:'Salary Entries', value:state.salaryEntries.length },
              { label:'Budgets Set',    value:Object.keys(state.budget).length },
            ].map(({label,value})=>(
              <div key={label} className="bg-cream-100 rounded-xl p-3">
                <p className="font-display text-2xl text-ink-800">{value}</p>
                <p className="text-xs text-ink-600/60 font-body mt-1 leading-tight">{label}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section icon={Shield} title="Backup & Restore">
          <p className="text-sm text-ink-600/60 font-body mb-4">
            Data is stored in your browser. Export regularly to prevent data loss.
          </p>
          <div className="flex gap-3 flex-wrap">
            <button onClick={handleExport} className="btn-primary flex items-center gap-2 text-sm">
              <Download size={14}/> Export
            </button>
            <label className="btn-secondary flex items-center gap-2 cursor-pointer text-sm">
              <Upload size={14}/> {imported?'Importing…':'Import'}
              <input type="file" accept=".json" className="hidden" onChange={handleImport}/>
            </label>
          </div>
          <div className="mt-3 bg-gold-400/10 border border-gold-500/30 rounded-lg p-3">
            <p className="text-xs text-gold-600 font-body">⚠ Import overwrites all current data. Export first.</p>
          </div>
        </Section>

        <Section icon={Info} title="About Ledger">
          <div className="space-y-1.5 text-sm font-body text-ink-600/70">
            {[
              ['Version','1.0.0'],['Framework','React + Vite'],
              ['Styling','Tailwind CSS v3'],['Charts','Recharts'],
              ['Storage','LocalStorage'],['Icons','Lucide React'],
            ].map(([k,v])=>(
              <div key={k} className="flex justify-between items-center py-1.5"
                style={{borderBottom:'1px solid rgba(26,18,8,0.06)'}}>
                <span>{k}</span>
                <span className="font-mono text-xs text-ink-800 bg-cream-100 px-2 py-0.5 rounded">{v}</span>
              </div>
            ))}
          </div>
        </Section>

        <div className="card" style={{borderColor:'rgba(212,90,90,0.25)'}}>
          <h3 className="font-display text-base text-rose-600 mb-2">Danger Zone</h3>
          <p className="text-sm text-ink-600/60 font-body mb-4">Permanently delete all data. Cannot be undone.</p>
          <button onClick={()=>setShowClear(true)} className="btn-danger flex items-center gap-2 text-sm">
            <Trash2 size={14}/> Clear All Data
          </button>
        </div>
      </div>

      {showClear && (
        <ConfirmDialog
          message="This will permanently delete ALL transactions, salary entries, and budgets. Cannot be undone."
          onConfirm={handleClear}
          onCancel={()=>setShowClear(false)}/>
      )}
    </div>
  )
}
