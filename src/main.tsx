import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/bricolage-grotesque/wght.css'
import './index.css'
import App from './App.tsx'
import { startSmoothScroll } from './smoothScroll.ts'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App page={document.body.dataset.page ?? 'home'} />
  </StrictMode>,
)

startSmoothScroll()
