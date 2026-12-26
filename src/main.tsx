import { StrictMode, Suspense, lazy } from 'react'
import { createRoot } from 'react-dom/client'

import '@fontsource-variable/sora/index.css'
import '@fontsource-variable/manrope/index.css'
import '@fontsource-variable/jetbrains-mono/index.css'
import './index.css'

import App from './App'

// The Three.js cord studio is a development-only tool (`?studio=1`).
// Gating on import.meta.env.DEV lets production builds drop it (and Three.js) entirely.
const StudioPage = import.meta.env.DEV
  ? lazy(() => import('./StudioPage'))
  : null

const showStudio = StudioPage !== null && new URLSearchParams(window.location.search).has('studio')

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Suspense fallback={<div className="min-h-screen bg-paper" />}>
      {showStudio ? <StudioPage /> : <App />}
    </Suspense>
  </StrictMode>,
)
