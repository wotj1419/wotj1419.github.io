import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'

import { prepareInitialScroll } from './hooks/scroll/initialScroll'

prepareInitialScroll()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
