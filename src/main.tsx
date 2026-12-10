import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { PortafolioPage } from '@/pages/PortafolioPage'
import './index.css'

// Una sola pantalla: no hace falta router.
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <PortafolioPage />
  </StrictMode>,
)
