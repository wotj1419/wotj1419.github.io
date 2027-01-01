import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import App from '../../App'
import { setupPortfolio } from '../../test/setupPortfolio'

describe('home section snap', () => {
  setupPortfolio()
  function wheel(deltaY: number, options: WheelEventInit = {}) {
    const event = new WheelEvent('wheel', { deltaY, bubbles: true, cancelable: true, ...options })
    window.dispatchEvent(event)
    return event.defaultPrevented
  }

  let frame: FrameRequestCallback | undefined
  function advanceFrame(ms: number) {
    const pending = frame
    frame = undefined
    pending?.(performance.now() + ms)
  }

  function expectSnap(top: number) {
    advanceFrame(710)
    expect(window.scrollTo).toHaveBeenLastCalledWith({ top, behavior: 'instant' })
  }

  function setupHero() {
    frame = undefined
    vi.spyOn(window, 'requestAnimationFrame').mockImplementation((callback) => {
      frame = callback
      return 1
    })
    vi.spyOn(window, 'cancelAnimationFrame').mockImplementation(() => {
      frame = undefined
    })
    render(<App />)
    const projects = document.getElementById('projects')!
    projects.style.scrollMarginTop = '-36px'
    const list = projects.querySelector<HTMLElement>('.project-list')!
    list.style.rowGap = '60px'
    Object.defineProperty(document.querySelector('.mast')!, 'offsetHeight', { value: 42 })
    const tech = document.getElementById('tech')!
    tech.style.scrollMarginTop = '-36px'
    let gridHeight = 956
    vi.spyOn(tech, 'getBoundingClientRect').mockImplementation(
      () => new DOMRect(0, 2643 - window.scrollY, 1280, 345 + gridHeight),
    )
    vi.spyOn(tech.querySelector('.tech-grid')!, 'getBoundingClientRect').mockImplementation(
      () => new DOMRect(0, 2900 - window.scrollY, 960, gridHeight),
    )
    const experience = document.getElementById('experience')!
    experience.style.scrollMarginTop = '-20px'
    vi.spyOn(experience, 'getBoundingClientRect').mockImplementation(
      () => new DOMRect(0, 2988 + gridHeight - window.scrollY, 920, 1400),
    )
    vi.spyOn(experience.querySelector('.timeline')!, 'getBoundingClientRect').mockImplementation(
      () => new DOMRect(0, 3176 - window.scrollY + gridHeight, 920, 1140),
    )
    const awards = document.getElementById('awards')!
    awards.style.scrollMarginTop = '-20px'
    vi.spyOn(awards, 'getBoundingClientRect').mockImplementation(
      () => new DOMRect(0, 4388 + gridHeight - window.scrollY, 920, 400),
    )
    vi.spyOn(awards.querySelector('.award-card')!, 'getBoundingClientRect').mockImplementation(
      () => new DOMRect(0, 4576 + gridHeight - window.scrollY, 920, 140),
    )
    const contact = document.getElementById('contact')!
    contact.style.scrollMarginTop = '42px'
    vi.spyOn(contact, 'getBoundingClientRect').mockImplementation(
      () => new DOMRect(0, 4788 + gridHeight - window.scrollY, 920, 600),
    )
    vi.spyOn(document.documentElement, 'scrollHeight', 'get').mockReturnValue(7000)
    vi.spyOn(list, 'getBoundingClientRect').mockImplementation(
      () => new DOMRect(0, 1035 - window.scrollY, 1100, 1520),
    )
    list.querySelectorAll<HTMLElement>('.project-card').forEach((card, index) => {
      Object.defineProperty(card, 'offsetHeight', { value: [500, 430, 470][index] })
      card.style.top = [56, 70, 84][index] + 'px'
    })
    vi.spyOn(projects, 'getBoundingClientRect').mockImplementation(
      () => new DOMRect(0, 800 - window.scrollY, 1280, 1843),
    )
    Object.defineProperty(window, 'scrollY', { configurable: true, value: 0 })
    return (height: number) => {
      gridHeight = height
    }
  }

  it('hides the heading at the first card without changing the later stack offsets', () => {
    setupHero()
    document.querySelector<HTMLElement>('.projects-heading')!.style.marginBottom = '10px'
    document.querySelector<HTMLElement>('.project-card')!.style.top = '52px'
    Object.defineProperty(window, 'scrollY', { value: 836 })
    expect(wheel(100)).toBe(true)
    expectSnap(1035 - 42 - 10)
    Object.defineProperty(window, 'scrollY', { value: 983 })
    expect(wheel(100)).toBe(true)
    expectSnap(1525)
  })

  it('snaps through projects to Tech in both directions, then releases the wheel', () => {
    setupHero()
    const stops = [0, 836, 969, 1525, 2001, 2679]
    const move = (delta: number, top: number) => {
      expect(wheel(delta)).toBe(true)
      expectSnap(top)
      Object.defineProperty(window, 'scrollY', { value: top })
    }
    expect(wheel(20)).toBe(true)
    expect(window.scrollTo).not.toHaveBeenCalled()
    for (const top of stops.slice(1)) move(100, top)
    expect(wheel(120)).toBe(false)
    Object.defineProperty(window, 'scrollY', { value: 2900 })
    expect(wheel(-100)).toBe(false)
    move(-500, 2679)
    for (const top of stops.slice(0, -1).reverse()) move(-100, top)
    expect(wheel(-100)).toBe(false)
  })

  it('lets the last Tech row settle before snapping to Experience, then scrolls freely', () => {
    setupHero()
    const clock = vi.spyOn(performance, 'now')
    vi.stubGlobal('innerHeight', 768)
    try {
      clock.mockReturnValue(100)
      Object.defineProperty(window, 'scrollY', { value: 2900 })
      expect(wheel(100)).toBe(false)
      Object.defineProperty(window, 'scrollY', { value: 3000 })
      expect(wheel(450)).toBe(true)
      expect(window.scrollTo).toHaveBeenLastCalledWith({ top: 3100, behavior: 'instant' })
      Object.defineProperty(window, 'scrollY', { value: 3100 })
      clock.mockReturnValue(116)
      expect(wheel(140)).toBe(true)
      expect(window.scrollTo).toHaveBeenCalledTimes(1)
      clock.mockReturnValue(400)
      expect(wheel(120)).toBe(true)
      expectSnap(3964)
      Object.defineProperty(window, 'scrollY', { value: 3964 })
      clock.mockReturnValue(1200)
      expect(wheel(120)).toBe(false)
      expect(wheel(-120)).toBe(true)
      expectSnap(3100)
      Object.defineProperty(window, 'scrollY', { value: 3100 })
      expect(wheel(-100)).toBe(false)
    } finally {
      clock.mockRestore()
      vi.unstubAllGlobals()
    }
  })

  it('scrolls through Experience and pauses at the last entry before snapping to Awards', () => {
    setupHero()
    const clock = vi.spyOn(performance, 'now')
    vi.stubGlobal('innerHeight', 768)
    try {
      clock.mockReturnValue(100)
      Object.defineProperty(window, 'scrollY', { value: 4200 })
      expect(wheel(120)).toBe(false)
      expect(wheel(-120)).toBe(false)
      expect(wheel(600)).toBe(true)
      expect(window.scrollTo).toHaveBeenLastCalledWith({ top: 4516, behavior: 'instant' })
      Object.defineProperty(window, 'scrollY', { value: 4516 })
      clock.mockReturnValue(116)
      expect(wheel(150)).toBe(true)
      expect(window.scrollTo).toHaveBeenCalledTimes(1)
      clock.mockReturnValue(350)
      expect(wheel(120)).toBe(true)
      expectSnap(5364)
      Object.defineProperty(window, 'scrollY', { value: 5364 })
      clock.mockReturnValue(1250)
      expect(wheel(-120)).toBe(true)
      expectSnap(4516)
    } finally {
      vi.unstubAllGlobals()
    }
  })

  it('snaps from Awards to Contact and back, leaving the footer scrollable', () => {
    setupHero()
    Object.defineProperty(window, 'scrollY', { value: 5364 })
    expect(wheel(120)).toBe(true)
    expectSnap(5702)
    Object.defineProperty(window, 'scrollY', { value: 5702 })
    expect(wheel(120)).toBe(false)
    Object.defineProperty(window, 'scrollY', { value: 5900 })
    expect(wheel(-100)).toBe(false)
    expect(wheel(-300)).toBe(true)
    expectSnap(5702)
    Object.defineProperty(window, 'scrollY', { value: 5702 })
    expect(wheel(-120)).toBe(true)
    expectSnap(5364)
  })

  it('keeps a tall award card readable before moving to Contact', () => {
    setupHero()
    vi.stubGlobal('innerHeight', 260)
    try {
      Object.defineProperty(window, 'scrollY', { value: 5364 })
      expect(wheel(40)).toBe(false)
      expect(wheel(180)).toBe(true)
      expect(window.scrollTo).toHaveBeenLastCalledWith({ top: 5424, behavior: 'instant' })
    } finally {
      vi.unstubAllGlobals()
    }
  })

  it('snaps directly when Experience fits, even if Awards cannot reach the mast', () => {
    setupHero()
    vi.stubGlobal('innerHeight', 1800)
    try {
      Object.defineProperty(window, 'scrollY', { value: 3964 })
      expect(wheel(120)).toBe(true)
      expectSnap(5200)
      Object.defineProperty(window, 'scrollY', { value: 5200 })
      expect(wheel(-120)).toBe(true)
      expectSnap(3964)
    } finally {
      vi.unstubAllGlobals()
    }
  })

  it('recalculates the last row when the filtered Tech grid fits on screen', () => {
    const resizeGrid = setupHero()
    Object.defineProperty(window, 'scrollY', { value: 2679 })
    expect(wheel(100)).toBe(false)
    resizeGrid(200)
    expect(wheel(100)).toBe(true)
    expectSnap(3208)
  })

  it('holds the Tech heading against wheel momentum and releases on a new gesture', () => {
    setupHero()
    const clock = vi.spyOn(performance, 'now')
    try {
      Object.defineProperty(window, 'scrollY', { value: 2001 })
      clock.mockReturnValue(100)
      expect(wheel(120)).toBe(true)
      expect(frame).toBeDefined()
      Object.defineProperty(window, 'scrollY', { value: 2650 })
      clock.mockReturnValue(530)
      expect(wheel(72)).toBe(true)
      expectSnap(2679)
      Object.defineProperty(window, 'scrollY', { value: 2679 })
      clock.mockReturnValue(546)
      expect(wheel(56)).toBe(true)
      clock.mockReturnValue(750)
      expect(wheel(120)).toBe(false)
      expect(window.scrollTo).toHaveBeenCalledTimes(1)
    } finally {
      clock.mockRestore()
    }
  })

  it('keeps a single wheel gesture from skipping a stop during the transition', () => {
    setupHero()
    wheel(150)
    expect(wheel(160)).toBe(true)
    expectSnap(836)
    expect(window.scrollTo).toHaveBeenCalledTimes(1)
    Object.defineProperty(window, 'scrollY', { value: 836 })
    expect(wheel(15)).toBe(true)
    expect(wheel(20)).toBe(true)
    expect(window.scrollTo).toHaveBeenCalledTimes(1)
  })

  it('interrupts a running snap and returns to its origin on a reverse wheel', () => {
    setupHero()
    wheel(100)
    advanceFrame(220)
    const middle = vi.mocked(window.scrollTo).mock.calls[0][0] as unknown as ScrollToOptions
    expect(middle.top).toBeGreaterThan(0)
    expect(middle.top).toBeLessThan(836)
    Object.defineProperty(window, 'scrollY', { value: middle.top })
    expect(wheel(-35)).toBe(true)
    expectSnap(0)
    expect(frame).toBeUndefined()
  })

  it('retains both end points through two quick reversals', () => {
    setupHero()
    wheel(120)
    advanceFrame(250)
    Object.defineProperty(window, 'scrollY', { value: 430 })
    wheel(-100)
    advanceFrame(170)
    Object.defineProperty(window, 'scrollY', { value: 260 })
    wheel(100)
    expectSnap(836)
  })

  it('accumulates small trackpad deltas and stops an animation on pointer input', () => {
    setupHero()
    wheel(12)
    wheel(12)
    expect(frame).toBeUndefined()
    wheel(14)
    expect(frame).toBeDefined()
    fireEvent.pointerDown(window)
    expect(frame).toBeUndefined()
  })

  it('settles a slow touch after inertia and leaves list interiors and fast flicks alone', () => {
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'performance'] })
    try {
      setupHero()
      const swipe = (start: number, end: number, dy: number, ms: number) => {
        Object.defineProperty(window, 'scrollY', { value: start })
        fireEvent.touchStart(window, { touches: [{ clientX: 140, clientY: 600 }] })
        vi.advanceTimersByTime(ms)
        Object.defineProperty(window, 'scrollY', { value: end })
        fireEvent.touchEnd(window, {
          touches: [],
          changedTouches: [{ clientX: 140, clientY: 600 - dy }],
        })
        fireEvent.scroll(window)
        vi.advanceTimersByTime(180)
      }
      swipe(0, 720, 320, 600)
      expectSnap(836)
      swipe(2800, 2950, 150, 400)
      expect(frame).toBeUndefined()
      swipe(0, 320, 280, 700)
      expect(frame).toBeUndefined()
      swipe(0, 470, 320, 90)
      expect(frame).toBeUndefined()
      swipe(1525, 1010, -220, 500)
      expectSnap(969)
    } finally {
      vi.useRealTimers()
    }
  })

  it('allows tall cards to scroll normally until the end of their content', () => {
    setupHero()
    vi.stubGlobal('innerHeight', 390)
    try {
      Object.defineProperty(window, 'scrollY', { value: 969 })
      expect(wheel(100)).toBe(false)
      Object.defineProperty(window, 'scrollY', { value: 1050 })
      expect(wheel(-80)).toBe(false)
      expect(window.scrollTo).not.toHaveBeenCalled()
    } finally {
      vi.unstubAllGlobals()
    }
  })

  it('discards idle and reversed wheel input, and leaves zoom and horizontal gestures alone', () => {
    setupHero()
    const clock = vi.spyOn(performance, 'now')
    try {
      clock.mockReturnValue(100)
      expect(wheel(20)).toBe(true)
      clock.mockReturnValue(700)
      expect(wheel(20)).toBe(true)
      expect(wheel(-40)).toBe(false)
      expect(wheel(20)).toBe(true)
      expect(wheel(120, { ctrlKey: true })).toBe(false)
      expect(wheel(40, { deltaX: 80 })).toBe(false)
      expect(window.scrollTo).not.toHaveBeenCalled()
      expect(wheel(3, { deltaMode: 1 })).toBe(true)
      expectSnap(836)
      expect(window.scrollTo).toHaveBeenCalledTimes(1)
    } finally {
      clock.mockRestore()
    }
  })

  it('leaves the wheel alone in static mode and in project dialogs', () => {
    setupHero()
    fireEvent.click(screen.getByRole('button', { name: '모션 끄기' }))
    expect(wheel(200)).toBe(false)
    fireEvent.click(screen.getByRole('button', { name: '모션 켜기' }))
    expect(wheel(40)).toBe(true)
    fireEvent.click(screen.getByRole('button', { name: 'ITDA 프로젝트 미리보기 열기' }))
    expect(wheel(200)).toBe(false)
  })
})
