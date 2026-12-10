import { lazy, StrictMode, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import { ErrorBoundary } from '@/components/layout/ErrorBoundary'
import { PortafolioSkeleton } from '@/features/portafolio/components/PortafolioSkeleton'
import './index.css'

// La pantalla va en un archivo JS aparte: mientras se descarga se ve el skeleton.
// lazy() espera un export default; PortafolioPage es un export con nombre, por eso el .then
const PortafolioPage = lazy(() =>
  import('@/pages/PortafolioPage').then((m) => ({ default: m.PortafolioPage })),
)

// Una sola pantalla: no hace falta router.
// ErrorBoundary va por fuera de Suspense: también atrapa el error si falla la descarga de la pantalla.
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ErrorBoundary>
      <Suspense fallback={<PortafolioSkeleton />}>
        <PortafolioPage />
      </Suspense>
    </ErrorBoundary>
  </StrictMode>,
)
