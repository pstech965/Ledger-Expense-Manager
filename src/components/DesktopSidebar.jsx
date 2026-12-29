import React from 'react'
import { useExpense } from '../context/ExpenseContext'
import {
  LayoutDashboard, ArrowUpDown, Wallet, PiggyBank,
  BarChart3, Settings, BookOpen, Calculator
} from 'lucide-react'

export const NAV_ITEMS = [
  { id:'dashboard',    label:'Dashboard',    icon:LayoutDashboard },
  { id:'transactions', label:'Transactions', icon:ArrowUpDown },
  { id:'salary',       label:'Salary',       icon:Wallet },
  { id:'budget',       label:'Budget',       icon:PiggyBank },
  { id:'reports',      label:'Reports',      icon:BarChart3 },
  { id:'calculator',   label:'Calculator',   icon:Calculator },
  { id:'settings',     label:'Settings',     icon:Settings },
]

export default function DesktopSidebar() {
  const { state, setView } = useExpense()

  return (
    // hidden on mobile/tablet, visible on lg+
    <aside className="hidden lg:flex"
           style={{
             width:'224px', flexShrink:0, flexDirection:'column',
             background:'#1a1208', color:'#f9f5ec',
             height:'100%', overflowY:'auto', zIndex:20,
           }}>
      {/* Logo */}
      <div style={{ padding:'20px', borderBottom:'1px solid rgba(249,245,236,0.1)', display:'flex', alignItems:'center', gap:'12px', flexShrink:0 }}>
        <div style={{ width:32, height:32, background:'#c49a2e', borderRadius:8, display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
          <BookOpen size={16} color="#1a1208" />
        </div>
        <div>
          <p className="font-display" style={{ fontSize:18, color:'#fdfcf8', lineHeight:1 }}>Ledger</p>
          <p className="font-body" style={{ fontSize:11, color:'rgba(249,245,236,0.4)', marginTop:3 }}>Expense Manager</p>
        </div>
      </div>

      {/* Nav */}
      <nav style={{ flex:1, padding:12 }}>
        {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
          const active = state.view === id
          return (
            <button key={id} onClick={() => setView(id)}
              className="font-body"
              style={{
                width:'100%', display:'flex', alignItems:'center', gap:10,
                padding:'10px 12px', borderRadius:8, fontSize:13, fontWeight:500,
                textAlign:'left', marginBottom:2, cursor:'pointer', border:'none',
                background: active ? 'rgba(196,154,46,0.18)' : 'transparent',
                color: active ? '#d4a840' : 'rgba(249,245,236,0.55)',
                outline: active ? '1px solid rgba(196,154,46,0.35)' : '1px solid transparent',
                transition:'all 0.15s',
              }}>
              <Icon size={16} color={active ? '#d4a840' : 'rgba(249,245,236,0.45)'} style={{ flexShrink:0 }} />
              <span style={{ overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{label}</span>
            </button>
          )
        })}
      </nav>

      {/* Footer */}
      <div style={{ padding:12, borderTop:'1px solid rgba(249,245,236,0.1)', flexShrink:0 }}>
        <p className="font-body" style={{ fontSize:11, color:'rgba(249,245,236,0.2)', textAlign:'center' }}>
          Ledger v1.0 · Data stored locally
        </p>
      </div>
    </aside>
  )
}
