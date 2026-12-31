import { cleanup } from '@testing-library/react'
import { afterEach, beforeEach, vi } from 'vitest'

export function setupPortfolio() {
  afterEach(() => {
    cleanup()
    vi.restoreAllMocks()
  })

  beforeEach(() => {
    history.replaceState(null, '', '/')
    localStorage.removeItem('portfolio-motion')
    Object.defineProperty(window, 'scrollY', { configurable: true, value: 420 })
    window.scrollTo = vi.fn()
  })
}
