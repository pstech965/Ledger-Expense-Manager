import React, { createContext, useContext, useState } from 'react'

const MobileNavContext = createContext(null)

export function MobileNavProvider({ children }) {
  const [isOpen, setIsOpen] = useState(false)
  return (
    <MobileNavContext.Provider value={{
      isOpen,
      openDrawer:  () => setIsOpen(true),
      closeDrawer: () => setIsOpen(false),
    }}>
      {children}
    </MobileNavContext.Provider>
  )
}

export const useMobileNav = () => {
  const ctx = useContext(MobileNavContext)
  if (!ctx) throw new Error('useMobileNav must be used inside MobileNavProvider')
  return ctx
}
