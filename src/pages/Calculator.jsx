import React, { useState, useCallback, useEffect } from 'react'
import { useExpense } from '../context/ExpenseContext'
import { formatCurrency } from '../utils/formatters'
import { ArrowDownCircle, RotateCcw, Save, Plus, X } from 'lucide-react'

function calcEMI(p, r, m) {
  if (!p||!r||!m) return null
  const rate = r/100/12
  if (rate===0) return p/m
  return (p*rate*Math.pow(1+rate,m))/(Math.pow(1+rate,m)-1)
}
function calcGST(amount, rate, mode) {
  const r=rate/100
  if (mode==='add') { const tax=amount*r; return {base:amount,tax,total:amount+tax} }
  const base=amount/(1+r); const tax=amount-base; return {base,tax,total:amount}
}

const BTNS = [['AC','+/-','%','÷'],['7','8','9','×'],['4','5','6','−'],['1','2','3','+'],[  '0','.','⌫','=']]
const BTN_CLS = {
  'AC':  'bg-rose-500 text-white hover:bg-rose-600 active:bg-rose-600',
  '+/-': 'bg-ink-700 text-cream-100 hover:bg-ink-800 active:bg-ink-800',
  '%':   'bg-ink-700 text-cream-100 hover:bg-ink-800 active:bg-ink-800',
  '÷':   'bg-gold-500 text-ink-900 font-bold hover:bg-gold-400 active:bg-gold-400',
  '×':   'bg-gold-500 text-ink-900 font-bold hover:bg-gold-400 active:bg-gold-400',
  '−':   'bg-gold-500 text-ink-900 font-bold hover:bg-gold-400 active:bg-gold-400',
  '+':   'bg-gold-500 text-ink-900 font-bold hover:bg-gold-400 active:bg-gold-400',
  '=':   'bg-moss-500 text-white font-bold hover:bg-moss-600 active:bg-moss-600',
  '⌫':   'bg-ink-700 text-cream-100 hover:bg-ink-800 active:bg-ink-800',
}
const DEF_BTN = 'bg-cream-200 text-ink-900 hover:bg-cream-100 active:bg-cream-100'

export default function Calculator() {
  const { addTransaction, CATEGORIES } = useExpense()
  const [display,  setDisplay]  = useState('0')
  const [prev,     setPrev]     = useState(null)
  const [operator, setOperator] = useState(null)
  const [waitNext, setWaitNext] = useState(false)
  const [history,  setHistory]  = useState([])
  const [tab,      setTab]      = useState('standard')
  const [emi,      setEmi]      = useState({principal:'',rate:'',months:''})
  const [emiRes,   setEmiRes]   = useState(null)
  const [gst,      setGst]      = useState({amount:'',rate:'18',mode:'add'})
  const [gstRes,   setGstRes]   = useState(null)
  const [tip,      setTip]      = useState({bill:'',tipPct:'15',people:'1'})
  const [tipRes,   setTipRes]   = useState(null)
  const [addModal, setAddModal] = useState(null)

  const fmt = v => {
    if (v==='Error') return 'Error'
    const n=parseFloat(v); if(isNaN(n)) return '0'
    const s=parseFloat(n.toPrecision(12)).toString()
    return s.length>14?n.toExponential(6):s
  }
  const evaluate = useCallback((a,op,b) => {
    const n1=parseFloat(a),n2=parseFloat(b)
    switch(op){case '+':return n1+n2;case '−':return n1-n2;case '×':return n1*n2;case '÷':return n2!==0?n1/n2:'Error';default:return n2}
  },[])
  const addHist = (expr,result) => setHistory(h=>[{expr,result,id:Date.now()},...h].slice(0,20))

  const handleBtn = useCallback(btn=>{
    if(btn==='AC'){setDisplay('0');setPrev(null);setOperator(null);setWaitNext(false);return}
    if(btn==='⌫'){setDisplay(d=>d.length>1?d.slice(0,-1):'0');return}
    if(btn==='+/-'){setDisplay(d=>fmt(parseFloat(d)*-1));return}
    if(btn==='%'){setDisplay(d=>fmt(parseFloat(d)/100));return}
    if(['+','−','×','÷'].includes(btn)){
      if(operator&&!waitNext){const r=fmt(evaluate(prev,operator,display));setDisplay(r);setPrev(r);addHist(`${prev} ${operator} ${display}`,r)}
      else setPrev(display)
      setOperator(btn);setWaitNext(true);return
    }
    if(btn==='='){
      if(!operator||!prev) return
      const r=fmt(evaluate(prev,operator,display));addHist(`${prev} ${operator} ${display}`,r)
      setDisplay(r);setPrev(null);setOperator(null);setWaitNext(false);return
    }
    if(btn==='.'&&display.includes('.')&&!waitNext) return
    if(waitNext){setDisplay(btn==='.'?'0.':btn);setWaitNext(false)}
    else setDisplay(d=>{ if(d==='0'&&btn!=='.') return btn; if(d.length>=14) return d; return d+btn })
  },[display,prev,operator,waitNext,evaluate])

  useEffect(()=>{
    if(tab!=='standard') return
    const map={'0':'0','1':'1','2':'2','3':'3','4':'4','5':'5','6':'6','7':'7','8':'8','9':'9','.':'.','Enter':'=','=':'=','Backspace':'⌫','Escape':'AC','+':'+','-':'−','*':'×','/':'÷','%':'%'}
    const h=e=>{ if(e.metaKey||e.ctrlKey) return; const b=map[e.key]; if(b){e.preventDefault();handleBtn(b)} }
    window.addEventListener('keydown',h); return ()=>window.removeEventListener('keydown',h)
  },[tab,handleBtn])

  const TABS = [{id:'standard',label:'Standard'},{id:'emi',label:'EMI'},{id:'gst',label:'GST'},{id:'tip',label:'Tip'}]

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h2 className="font-display text-2xl sm:text-3xl text-ink-900">Calculator</h2>
          <p className="text-xs sm:text-sm text-ink-600/60 font-body mt-0.5">Standard · EMI · GST · Tip Split</p>
        </div>
      </div>

      {/* Stack on mobile, side-by-side on lg+ */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 max-w-3xl">

        {/* ── Calculator panel ── */}
        <div className="card overflow-hidden p-0">
          {/* Tabs */}
          <div className="flex" style={{borderBottom:'2px solid rgba(26,18,8,0.08)'}}>
            {TABS.map(t=>(
              <button key={t.id} onClick={()=>setTab(t.id)}
                className={`flex-1 py-2.5 sm:py-3 text-xs sm:text-sm font-medium font-body transition-all
                  ${tab===t.id?'bg-ink-900 text-gold-400':'text-ink-600/60 hover:text-ink-800 hover:bg-cream-100 active:bg-cream-100'}`}>
                {t.label}
              </button>
            ))}
          </div>

          {/* Standard */}
          {tab==='standard' && (
            <div>
              <div className="bg-ink-900 px-4 py-4 sm:px-5 text-right min-h-[100px] flex flex-col justify-end">
                {operator && (
                  <div className="text-cream-200/40 text-xs font-mono mb-1">{prev} {operator}</div>
                )}
                <div className={`font-mono font-semibold text-cream-50 break-all leading-none
                  ${display.length>10?'text-2xl':display.length>7?'text-3xl':'text-4xl sm:text-5xl'}`}>
                  {display}
                </div>
              </div>
              <div className="p-2 sm:p-3 bg-ink-800/5 grid gap-2" style={{gridTemplateColumns:'repeat(4,1fr)'}}>
                {BTNS.flat().map((btn,i)=>(
                  <button key={i} onClick={()=>handleBtn(btn)}
                    className={`rounded-xl py-4 sm:py-5 text-base sm:text-lg font-body font-medium
                      transition-all duration-100 active:scale-95 select-none
                      ${BTN_CLS[btn]||DEF_BTN}`}>
                    {btn}
                  </button>
                ))}
              </div>
              {display!=='0'&&display!=='Error'&&(
                <div className="px-2 sm:px-3 pb-2 sm:pb-3">
                  <button onClick={()=>setAddModal({amount:Math.abs(parseFloat(display))})}
                    className="w-full btn-success text-sm flex items-center justify-center gap-2">
                    <ArrowDownCircle size={15}/> Add {formatCurrency(Math.abs(parseFloat(display)))} as Expense
                  </button>
                </div>
              )}
            </div>
          )}

          {/* EMI */}
          {tab==='emi' && (
            <div className="p-4 sm:p-5 space-y-3">
              {[{label:'Loan Amount (₹)',k:'principal',ph:'e.g. 500000'},{label:'Annual Rate (%)',k:'rate',ph:'e.g. 8.5'},{label:'Tenure (Months)',k:'months',ph:'e.g. 60'}].map(({label,k,ph})=>(
                <div key={k}>
                  <label className="label">{label}</label>
                  <input type="number" inputMode="decimal" className="input-field" placeholder={ph}
                    value={emi[k]} onChange={e=>setEmi(x=>({...x,[k]:e.target.value}))}/>
                </div>
              ))}
              <button onClick={()=>{const p=parseFloat(emi.principal),r=parseFloat(emi.rate),m=parseInt(emi.months);if(!p||!r||!m)return;const mo=calcEMI(p,r,m);const tot=mo*m;setEmiRes({monthly:mo,totalPay:tot,totalInt:tot-p,principal:p,months:m})}}
                className="btn-primary w-full">Calculate EMI</button>
              {emiRes && (
                <div className="bg-ink-900 rounded-xl p-4 space-y-2.5 animate-scale-in">
                  {[['Monthly EMI',emiRes.monthly,'text-gold-400 text-lg font-bold'],['Total Payment',emiRes.totalPay,'text-cream-100'],['Total Interest',emiRes.totalInt,'text-rose-400'],['Principal',emiRes.principal,'text-moss-400']].map(([l,v,cls])=>(
                    <div key={l} className="flex justify-between items-center">
                      <span className="text-cream-200/60 text-sm">{l}</span>
                      <span className={`font-mono text-sm ${cls}`}>{formatCurrency(v)}</span>
                    </div>
                  ))}
                  <div className="progress-bar mt-2">
                    <div className="flex h-2 rounded-full overflow-hidden">
                      <div className="bg-moss-500" style={{width:`${(emiRes.principal/emiRes.totalPay)*100}%`}}/>
                      <div className="bg-rose-500 flex-1"/>
                    </div>
                  </div>
                  <button onClick={()=>setAddModal({amount:emiRes.monthly})}
                    className="w-full btn-success text-sm flex items-center justify-center gap-2 mt-1">
                    <ArrowDownCircle size={14}/> Add Monthly EMI as Expense
                  </button>
                </div>
              )}
            </div>
          )}

          {/* GST */}
          {tab==='gst' && (
            <div className="p-4 sm:p-5 space-y-3">
              <div>
                <label className="label">Amount (₹)</label>
                <input type="number" inputMode="decimal" className="input-field" placeholder="Enter amount"
                  value={gst.amount} onChange={e=>setGst(x=>({...x,amount:e.target.value}))}/>
              </div>
              <div>
                <label className="label">GST Rate</label>
                <div className="grid grid-cols-4 gap-2 mb-2">
                  {['5','12','18','28'].map(r=>(
                    <button key={r} onClick={()=>setGst(x=>({...x,rate:r}))}
                      className={`py-2 rounded-lg text-sm font-medium border-2 transition-all
                        ${gst.rate===r?'bg-ink-900 text-gold-400 border-ink-900':'border-ink-800/20 text-ink-600 hover:border-ink-800/40'}`}>
                      {r}%
                    </button>
                  ))}
                </div>
                <input type="number" className="input-field" placeholder="Custom %" value={gst.rate} onChange={e=>setGst(x=>({...x,rate:e.target.value}))}/>
              </div>
              <div>
                <label className="label">Mode</label>
                <div className="grid grid-cols-2 gap-2">
                  {[{v:'add',l:'Add GST'},{v:'remove',l:'Remove GST'}].map(m=>(
                    <button key={m.v} onClick={()=>setGst(x=>({...x,mode:m.v}))}
                      className={`py-2.5 rounded-lg text-xs font-medium border-2 transition-all
                        ${gst.mode===m.v?'bg-ink-900 text-gold-400 border-ink-900':'border-ink-800/20 text-ink-600 hover:border-ink-800/40'}`}>
                      {m.l}
                    </button>
                  ))}
                </div>
              </div>
              <button onClick={()=>{const a=parseFloat(gst.amount),r=parseFloat(gst.rate);if(!a||!r)return;setGstRes(calcGST(a,r,gst.mode))}}
                className="btn-primary w-full">Calculate GST</button>
              {gstRes && (
                <div className="bg-ink-900 rounded-xl p-4 space-y-2.5 animate-scale-in">
                  {[['Base Amount',gstRes.base,'text-cream-100'],[`GST (${gst.rate}%)`,gstRes.tax,'text-gold-400'],['Total',gstRes.total,'text-moss-400 text-lg font-bold']].map(([l,v,cls])=>(
                    <div key={l} className={`flex justify-between items-center ${l==='Total'?'border-t border-cream-100/10 pt-2.5':''}`}>
                      <span className="text-cream-200/60 text-sm">{l}</span>
                      <span className={`font-mono text-sm ${cls}`}>{formatCurrency(v)}</span>
                    </div>
                  ))}
                  <button onClick={()=>setAddModal({amount:gstRes.total})} className="w-full btn-success text-sm flex items-center justify-center gap-2">
                    <ArrowDownCircle size={14}/> Add Total as Expense
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Tip */}
          {tab==='tip' && (
            <div className="p-4 sm:p-5 space-y-3">
              <div>
                <label className="label">Bill Amount (₹)</label>
                <input type="number" inputMode="decimal" className="input-field" placeholder="e.g. 1200"
                  value={tip.bill} onChange={e=>setTip(x=>({...x,bill:e.target.value}))}/>
              </div>
              <div>
                <label className="label">Tip %</label>
                <div className="grid grid-cols-4 gap-2 mb-2">
                  {['5','10','15','20'].map(p=>(
                    <button key={p} onClick={()=>setTip(x=>({...x,tipPct:p}))}
                      className={`py-2 rounded-lg text-sm font-medium border-2 transition-all
                        ${tip.tipPct===p?'bg-ink-900 text-gold-400 border-ink-900':'border-ink-800/20 text-ink-600 hover:border-ink-800/40'}`}>
                      {p}%
                    </button>
                  ))}
                </div>
                <input type="number" className="input-field" placeholder="Custom %" value={tip.tipPct} onChange={e=>setTip(x=>({...x,tipPct:e.target.value}))}/>
              </div>
              <div>
                <label className="label">Number of People</label>
                <input type="number" inputMode="numeric" min="1" className="input-field" placeholder="1"
                  value={tip.people} onChange={e=>setTip(x=>({...x,people:e.target.value}))}/>
              </div>
              <button onClick={()=>{const b=parseFloat(tip.bill),t=parseFloat(tip.tipPct),p=parseInt(tip.people)||1;if(!b||!t)return;const tipAmt=b*t/100;const total=b+tipAmt;setTipRes({tipAmt,total,perPerson:total/p,people:p})}}
                className="btn-primary w-full">Split Bill</button>
              {tipRes && (
                <div className="bg-ink-900 rounded-xl p-4 space-y-2.5 animate-scale-in">
                  {[['Tip Amount',tipRes.tipAmt,'text-gold-400'],['Total Bill',tipRes.total,'text-cream-100'],[`Per Person (${tipRes.people})`,tipRes.perPerson,'text-moss-400 text-lg font-bold']].map(([l,v,cls])=>(
                    <div key={l} className={`flex justify-between items-center ${l.startsWith('Per')?'border-t border-cream-100/10 pt-2.5':''}`}>
                      <span className="text-cream-200/60 text-sm">{l}</span>
                      <span className={`font-mono text-sm ${cls}`}>{formatCurrency(v)}</span>
                    </div>
                  ))}
                  <button onClick={()=>setAddModal({amount:tipRes.perPerson})} className="w-full btn-success text-sm flex items-center justify-center gap-2">
                    <ArrowDownCircle size={14}/> Add My Share as Expense
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* ── History panel ── */}
        <div className="card flex flex-col min-h-[300px] lg:min-h-0">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-display text-base sm:text-lg">Calculation History</h3>
            {history.length>0 && (
              <button onClick={()=>setHistory([])}
                className="text-xs font-body text-ink-600/50 hover:text-rose-500 flex items-center gap-1 transition-colors">
                <RotateCcw size={11}/> Clear
              </button>
            )}
          </div>
          {history.length===0 ? (
            <div className="flex-1 flex items-center justify-center text-ink-600/30">
              <div className="text-center">
                <div className="text-4xl mb-2">🧮</div>
                <p className="text-sm font-body">Calculations appear here</p>
              </div>
            </div>
          ) : (
            <div className="flex-1 overflow-y-auto space-y-1.5 max-h-64 lg:max-h-none">
              {history.map(h=>(
                <div key={h.id}
                  className="flex items-center justify-between py-2.5 px-3 rounded-lg bg-cream-100 hover:bg-cream-200/70 active:bg-cream-200/70 transition-colors group cursor-pointer"
                  onClick={()=>{setDisplay(h.result);setTab('standard')}}>
                  <div className="min-w-0">
                    <p className="text-xs text-ink-600/50 font-mono truncate">{h.expr}</p>
                    <p className="text-sm font-mono font-semibold text-ink-800 mt-0.5">= {h.result}</p>
                  </div>
                  <button onClick={e=>{e.stopPropagation();setAddModal({amount:Math.abs(parseFloat(h.result))})}}
                    className="opacity-0 group-hover:opacity-100 transition-opacity btn-success text-xs py-1 px-2 shrink-0 ml-2">
                    + Exp
                  </button>
                </div>
              ))}
            </div>
          )}
          <div className="mt-4 pt-4" style={{borderTop:'2px solid rgba(26,18,8,0.08)'}}>
            <p className="label text-ink-600/50 mb-2">Keyboard Shortcuts</p>
            <div className="grid grid-cols-2 gap-2 text-xs font-body text-ink-600/60">
              <div className="bg-cream-100 rounded-lg p-2"><p className="font-medium text-ink-700">Enter / =</p><p>Calculate</p></div>
              <div className="bg-cream-100 rounded-lg p-2"><p className="font-medium text-ink-700">Esc</p><p>Clear (AC)</p></div>
            </div>
          </div>
        </div>
      </div>

      {addModal && <AddExpModal amount={addModal.amount} onClose={()=>setAddModal(null)} onAdd={data=>{addTransaction(data);setAddModal(null)}} CATEGORIES={CATEGORIES}/>}
    </div>
  )
}

function AddExpModal({amount, onClose, onAdd, CATEGORIES}) {
  const [form, setForm] = useState({description:'', category:'', date:new Date().toISOString().split('T')[0], paymentMethod:'Cash', type:'expense'})
  return (
    <div className="modal-overlay" onClick={e=>e.target===e.currentTarget&&onClose()}>
      <div className="modal-content flex flex-col">
        <div className="flex items-center justify-between px-4 sm:px-5 py-4 border-b-2 border-ink-800/10 shrink-0">
          <div>
            <h3 className="font-display text-lg">Add as Transaction</h3>
            <p className="text-sm text-ink-600/60 font-body">
              Amount: <span className="font-mono font-bold text-moss-600">{formatCurrency(amount)}</span>
            </p>
          </div>
          <button onClick={onClose} className="btn-icon"><X size={18}/></button>
        </div>
        <div className="overflow-y-auto flex-1 px-4 sm:px-5 py-4 space-y-3">
          <div>
            <label className="label">Type</label>
            <div className="grid grid-cols-2 gap-2">
              {['expense','income'].map(t=>(
                <button key={t} onClick={()=>setForm(f=>({...f,type:t,category:''}))}
                  className={`py-2.5 rounded-xl border-2 text-sm font-medium capitalize transition-all
                    ${form.type===t
                      ? t==='expense'?'bg-rose-500 text-white border-rose-500':'bg-moss-500 text-white border-moss-500'
                      : 'border-ink-800/20 text-ink-600 hover:border-ink-800/40'}`}>
                  {t}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="label">Category</label>
            <select className="select-field" value={form.category} onChange={e=>setForm(f=>({...f,category:e.target.value}))}>
              <option value="">Select category</option>
              {(CATEGORIES[form.type]||[]).map(c=><option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label className="label">Description</label>
            <input type="text" className="input-field" placeholder="What's this for?"
              value={form.description} onChange={e=>setForm(f=>({...f,description:e.target.value}))}/>
          </div>
          <div>
            <label className="label">Date</label>
            <input type="date" className="input-field" value={form.date} onChange={e=>setForm(f=>({...f,date:e.target.value}))}/>
          </div>
        </div>
        <div className="flex gap-3 px-4 sm:px-5 py-4 border-t-2 border-ink-800/10 shrink-0">
          <button onClick={onClose} className="btn-secondary flex-1">Cancel</button>
          <button onClick={()=>onAdd({...form,amount,tags:'',note:''})} className="btn-primary flex-1">Add Transaction</button>
        </div>
      </div>
    </div>
  )
}
