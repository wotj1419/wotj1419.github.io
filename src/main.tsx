import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'

// A reload of the main page starts a new visit. Keep shared links and history traversal intact.
const navigation = performance.getEntriesByType('navigation')[0] as
  PerformanceNavigationTiming | undefined
if (
  navigation?.type === 'reload' &&
  /^#(home|projects|tech|experience|awards|contact)$/.test(location.hash)
) {
  history.replaceState(history.state, '', location.pathname + location.search)
}
if (navigation?.type !== 'back_forward' && (!location.hash || location.hash === '#home')) {
  const previous = history.scrollRestoration
  history.scrollRestoration = 'manual'
  window.addEventListener(
    'pageshow',
    () => {
      // Cancel the browser's pending smooth restoration once the new document has layout.
      requestAnimationFrame(() => {
        window.scrollTo({ top: 0, behavior: 'instant' })
        history.scrollRestoration = previous
      })
    },
    { once: true },
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
