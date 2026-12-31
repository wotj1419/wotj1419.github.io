import { afterEach, describe, expect, it, vi } from 'vitest'
import { prepareInitialScroll } from './initialScroll'

describe('initial scroll position', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
    history.replaceState(null, '', '/')
    history.scrollRestoration = 'auto'
  })
  function visit(url: string, type: PerformanceNavigationTiming['type']) {
    history.replaceState({ visit: 1 }, '', url)
    history.scrollRestoration = 'auto'
    vi.stubGlobal('performance', { getEntriesByType: () => [{ type }] })
    const scrollTo = vi.fn()
    vi.stubGlobal('scrollTo', scrollTo)
    const frames: FrameRequestCallback[] = []
    vi.stubGlobal('requestAnimationFrame', (fn: FrameRequestCallback) => frames.push(fn))
    prepareInitialScroll()
    const restoration = history.scrollRestoration
    window.dispatchEvent(new Event('pageshow'))
    window.dispatchEvent(new Event('pageshow'))
    frames.forEach((fn) => fn(0))
    return { scrollTo, restoration }
  }
  it.each(['', 'home', 'projects', 'tech', 'experience', 'awards', 'contact'])(
    'starts at the hero after reloading #%s',
    (section) => {
      const { scrollTo, restoration } = visit(
        '/?view=test' + (section ? '#' + section : ''),
        'reload',
      )
      expect(restoration).toBe('manual')
      expect(location.search).toBe('?view=test')
      expect(location.hash).toBe('')
      expect(history.state).toEqual({ visit: 1 })
      expect(scrollTo).toHaveBeenCalledExactlyOnceWith({ top: 0, behavior: 'instant' })
      expect(history.scrollRestoration).toBe('auto')
    },
  )
  it('starts a fresh visit at the hero', () => {
    expect(visit('/', 'navigate').scrollTo).toHaveBeenCalledWith({ top: 0, behavior: 'instant' })
  })
  it.each([
    ['#projects/itda', 'reload'],
    ['#projects', 'navigate'],
    ['#tech', 'back_forward'],
    ['', 'back_forward'],
  ] as const)('preserves %s on %s', (hash, type) => {
    const { scrollTo, restoration } = visit('/' + hash, type)
    expect(restoration).toBe('auto')
    expect(location.hash).toBe(hash)
    expect(scrollTo).not.toHaveBeenCalled()
  })
})
