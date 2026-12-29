import React from 'react'
import { ExpenseProvider, useExpense } from './context/ExpenseContext'
import DesktopSidebar from './components/DesktopSidebar'
import MobileTopBar   from './components/MobileTopBar'
import MobileBottomBar from './components/MobileBottomBar'
import MobileDrawer   from './components/MobileDrawer'
import Dashboard    from './pages/Dashboard'
import Transactions from './pages/Transactions'
import Salary       from './pages/Salary'
import Budget       from './pages/Budget'
import Reports      from './pages/Reports'
import Calculator   from './pages/Calculator'
import Settings     from './pages/Settings'

function PageRouter() {
  const { state } = useExpense()

  const pages = {
    dashboard:    <Dashboard />,
    transactions: <Transactions />,
    salary:       <Salary />,
    budget:       <Budget />,
    reports:      <Reports />,
    calculator:   <Calculator />,
    settings:     <Settings />,
  }

  return (
    <div style={{ display:'flex', height:'100dvh', minHeight:'100vh', overflow:'hidden', background:'#f9f5ec' }}>

      {/* ① Desktop sidebar: only on lg+ */}
      <DesktopSidebar />

      {/* ② Right column: takes remaining width */}
      <div style={{ display:'flex', flexDirection:'column', flex:1, minWidth:0, overflow:'hidden' }}>

        {/* ③ Mobile top bar: hidden on lg+ via className */}
        <MobileTopBar />

        {/* ④ Scrollable page content */}
        <main style={{ flex:1, overflowY:'auto', overflowX:'hidden', WebkitOverflowScrolling:'touch' }}
              className="pb-20 lg:pb-0">
          {pages[state.view] ?? <Dashboard />}
        </main>
      </div>

      {/* ⑤ Drawer (fixed overlay) */}
      <MobileDrawer />

      {/* ⑥ Bottom tab bar (fixed) */}
      <MobileBottomBar />
    </div>
  )
}

export default function App() {
  return (
    <ExpenseProvider>
      <PageRouter />
    </ExpenseProvider>
  )
}
