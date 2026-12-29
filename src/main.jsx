import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import { MobileNavProvider } from './context/MobileNavContext.jsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <MobileNavProvider>
      <App />
    </MobileNavProvider>
  </React.StrictMode>,
)
