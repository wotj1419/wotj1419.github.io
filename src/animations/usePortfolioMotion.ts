import { clampProgress } from './clampProgress'
import { observeSectionReveals } from './sectionReveals'
import { createCardStackUpdater } from './cardStack'
import { createContactLayoutUpdater } from './contactLayout'
import { useLayoutEffect, useRef } from 'react'
import type { drawHeroCanvas } from './heroCanvas'

type MotionOptions = {
  draw?: typeof drawHeroCanvas
  introDurationSeconds?: number
  cardRevealExponent?: number
  replayKey?: number
  isMotionPaused: boolean
  isActive?: boolean
  introSkipped: boolean
}

export function usePortfolioMotion({
  draw,
  introDurationSeconds = 2.25,
  cardRevealExponent = 2,
  replayKey = 0,
  isMotionPaused,
  isActive = true,
  introSkipped,
}: MotionOptions) {
  const page = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    if (!page.current) return
    const root = page.current
    root.inert = !isActive
    if (!window.IntersectionObserver || !window.ResizeObserver) return
    const hero = root.querySelector<HTMLElement>('.intro')!
    const canvas = hero.querySelector('canvas')
    const ctx = canvas?.getContext('2d')
    const updateContact = createContactLayoutUpdater(root, isMotionPaused)
    const updateCards = createCardStackUpdater(root, isMotionPaused, cardRevealExponent)
    const stopObservingReveals = observeSectionReveals(root, isMotionPaused)
    let pointerX = 0,
      pointerY = 0,
      x = 0,
      y = 0,
      progress = 0,
      frameId = 0
    let lastFrameTime = 0,
      heroVisible = true,
      needsLayout = true
    const start = performance.now()
    function handlePointerMove(e: PointerEvent) {
      pointerX = (e.clientX / innerWidth) * 2 - 1
      pointerY = (e.clientY / innerHeight) * 2 - 1
      if (isMotionPaused) return
      const item = e.target instanceof Element && e.target.closest<HTMLElement>('.tech-grid li')
      if (item) {
        const bounds = item.getBoundingClientRect()
        item.style.setProperty(
          '--lean',
          ((e.clientX - bounds.left) / bounds.width - 0.5) * 30 + 'deg',
        )
      }
    }
    function updateLayout() {
      const viewportHeight = innerHeight
      // Keep the intro controls readable until a short screen has reached them.
      const overflow = Math.max(0, hero.offsetHeight - viewportHeight)
      progress = clampProgress(
        (window.scrollY - overflow) / Math.max(1, hero.offsetHeight - overflow),
      )
      if (overflow)
        root.style.setProperty('--mast-opacity', String(clampProgress(window.scrollY / 24)))
      else root.style.removeProperty('--mast-opacity')
      updateContact(viewportHeight)
      heroVisible = progress < 0.98
      root.style.setProperty('--progress', String(isMotionPaused ? 0 : progress))
      root.style.setProperty(
        '--read',
        String(
          clampProgress(
            window.scrollY / Math.max(1, document.documentElement.scrollHeight - viewportHeight),
          ),
        ),
      )
      updateCards(viewportHeight)
      needsLayout = false
    }
    function animate(now: number) {
      if (needsLayout) updateLayout()
      if (
        !isMotionPaused &&
        isActive &&
        heroVisible &&
        !document.hidden &&
        now - lastFrameTime >= 1000 / 60 - 1
      ) {
        const follow = Math.min(0.32, (now - lastFrameTime) * 0.0065)
        lastFrameTime = now
        x += (pointerX - x) * follow
        y += (pointerY - y) * follow
        hero.style.setProperty('--x', x.toFixed(4))
        hero.style.setProperty('--y', y.toFixed(4))
        if (ctx) {
          const elapsedSeconds = (now - start) / 1000
          const intro = introSkipped ? 1 : clampProgress(elapsedSeconds / introDurationSeconds)
          draw?.(ctx, elapsedSeconds, x, y, progress, intro)
        }
      }
      frameId = 0
      if (!isMotionPaused && isActive && heroVisible) frameId = requestAnimationFrame(animate)
    }
    function scheduleLayout() {
      needsLayout = true
      if (!frameId) frameId = requestAnimationFrame(animate)
    }
    function resize() {
      if (canvas && ctx) {
        const width = Math.min(1500, Math.round(canvas.clientWidth * Math.min(2, devicePixelRatio)))
        if (canvas.width === width && canvas.height === width && !isMotionPaused && isActive) {
          scheduleLayout()
          return
        }
        canvas.width = canvas.height = width
        ctx.setTransform(width / 720, 0, 0, width / 720, 0, 0)
        if (isMotionPaused || !isActive) draw?.(ctx, 2, 0, 0, 0, 1)
      }
      scheduleLayout()
    }
    const observer = new ResizeObserver(resize)
    observer.observe(root)
    updateLayout()
    resize()
    root.addEventListener('focusout', scheduleLayout)
    window.addEventListener('pointermove', handlePointerMove)
    window.addEventListener('scroll', scheduleLayout, { passive: true })
    window.addEventListener('resize', resize)
    // Static canvas labels need a redraw after the web font replaces the fallback.
    if (isMotionPaused) document.fonts?.addEventListener('loadingdone', resize)
    return () => {
      cancelAnimationFrame(frameId)
      root.removeEventListener('focusout', scheduleLayout)
      window.removeEventListener('scroll', scheduleLayout)
      window.removeEventListener('resize', resize)
      if (isMotionPaused) document.fonts?.removeEventListener('loadingdone', resize)
      window.removeEventListener('pointermove', handlePointerMove)
      observer.disconnect()
      stopObservingReveals()
    }
  }, [
    draw,
    introDurationSeconds,
    cardRevealExponent,
    replayKey,
    isMotionPaused,
    isActive,
    introSkipped,
  ])

  return page
}
