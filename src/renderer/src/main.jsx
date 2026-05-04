import './index.css'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import KioskShell from './components/resolution/KioskShell'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <KioskShell>
      <App />
    </KioskShell>
  </StrictMode>
)
