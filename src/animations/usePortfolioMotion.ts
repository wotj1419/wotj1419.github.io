import { useLayoutEffect, useRef } from 'react'
import type { drawHybrid } from './heroCanvas'

const clamp = (n: number) => Math.max(0, Math.min(n, 1))

type MotionOptions = {
  draw?: typeof drawHybrid
  duration?: number
  exponent?: number
  take?: number
  still: boolean
  active?: boolean
  introSkipped: boolean
}

export function usePortfolioMotion({
  draw,
  duration = 2.25,
  exponent = 2,
  take = 0,
  still,
  active = true,
  introSkipped,
}: MotionOptions) {
  const page = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    if (!page.current) return
    const root = page.current
    root.inert = !active
    if (!window.IntersectionObserver || !window.ResizeObserver) return
    const hero = root.querySelector<HTMLElement>('.intro')!
    const footer = root.querySelector<HTMLElement>('#home > #contact')
    const panel = footer?.querySelector<HTMLElement>('.contact')
    const mast = root.querySelector<HTMLElement>('.mast')
    const awards = root.querySelector<HTMLElement>('#awards')
    const links = panel?.querySelector<HTMLElement>('.contact-links')
    const canvas = hero.querySelector('canvas')
    const ctx = canvas?.getContext('2d')
    const cards = Array.from(root.querySelectorAll<HTMLElement>('.project-card'))
    const covers = cards.map((card) => card.querySelector<HTMLElement>('.project-image-button'))
    const targets = root.querySelectorAll<HTMLElement>(
      '.projects-heading, .tech-heading, .section-heading, .awards-heading, .timeline-item, .award-card, .contact, .tech-grid li',
    )
    root.classList.toggle('revealing', !still)
    const reveal = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) entry.target.classList.add('on-stage')
          else if (entry.boundingClientRect.top >= innerHeight)
            entry.target.classList.remove('on-stage')
        }
      },
      { threshold: 0.06 },
    )
    targets.forEach((el) => reveal.observe(el))
    const grid = root.querySelector('.tech-grid')!
    const onFilter = new MutationObserver((records) => {
      for (const record of records)
        record.removedNodes.forEach((node) => {
          if (node instanceof Element) reveal.unobserve(node)
        })
      grid.querySelectorAll('li').forEach((el) => reveal.observe(el))
    })
    onFilter.observe(grid, { childList: true })
    let px = 0,
      py = 0,
      x = 0,
      y = 0,
      progress = 0,
      frame = 0
    let lastTime = 0,
      heroVisible = true,
      dirty = true
    const start = performance.now()
    function pointer(e: PointerEvent) {
      px = (e.clientX / innerWidth) * 2 - 1
      py = (e.clientY / innerHeight) * 2 - 1
      if (still) return
      const item = e.target instanceof Element && e.target.closest<HTMLElement>('.tech-grid li')
      if (item) {
        const r = item.getBoundingClientRect()
        item.style.setProperty('--lean', ((e.clientX - r.left) / r.width - 0.5) * 30 + 'deg')
      }
    }
    function layout() {
      const h = innerHeight
      // Keep the intro controls readable until a short screen has reached them.
      const overflow = Math.max(0, hero.offsetHeight - h)
      progress = clamp((window.scrollY - overflow) / Math.max(1, hero.offsetHeight - overflow))
      if (overflow) root.style.setProperty('--mast-opacity', String(clamp(window.scrollY / 24)))
      else root.style.removeProperty('--mast-opacity')
      if (footer && panel && mast && awards && links) {
        // Keep the whole link group together at the Awards stop. Re-center at Contact.
        const top = footer.getBoundingClientRect().top
        const margin = parseFloat(getComputedStyle(awards).scrollMarginTop) || 0
        const previewTop = top - awards.getBoundingClientRect().top + margin
        const room = h - previewTop - links.offsetTop
        const inset =
          room >= links.offsetHeight + 36
            ? Math.min(48, room - links.offsetHeight - 12)
            : Math.max(48, room + 12)
        const fraction = clamp(
          (top - mast.offsetHeight) / Math.max(1, previewTop - mast.offsetHeight),
        )
        const shift = Math.min(0, inset - panel.offsetTop) * fraction
        footer.style.setProperty('--contact-shift', (still ? 0 : shift) + 'px')
      }
      heroVisible = progress < 0.98
      root.style.setProperty('--progress', String(still ? 0 : progress))
      root.style.setProperty(
        '--read',
        String(clamp(window.scrollY / Math.max(1, document.documentElement.scrollHeight - h))),
      )
      const rects = cards.map((card) => card.getBoundingClientRect())
      const heights = cards.map((card) => card.offsetHeight)
      // On stacked mobile layouts, finish the wipe as the photo enters the viewport.
      const coverHeights = innerWidth <= 760 ? covers.map((cover) => cover?.offsetHeight) : []
      cards.forEach((card, index) => {
        const rect = rects[index]
        const distance = Math.min(h * 0.63, rect.height * 0.95, coverHeights[index] || Infinity)
        const amount = still || !distance ? 1 : clamp((h - rect.top) / distance)
        const next = rects[index + 1]
        const covered =
          !still && next && rect.height ? clamp((rect.bottom - next.top) / rect.height) : 0
        card.style.setProperty('--in', String(1 - (1 - amount) ** exponent))
        card.style.setProperty('--covered', String(covered))
        card.style.setProperty('--i', String(index))
        card.classList.toggle('pinnable', heights[index] < h - 195 && !still)
      })
      dirty = false
    }
    function animate(now: number) {
      if (dirty) layout()
      if (!still && active && heroVisible && !document.hidden && now - lastTime >= 1000 / 60 - 1) {
        const follow = Math.min(0.32, (now - lastTime) * 0.0065)
        lastTime = now
        x += (px - x) * follow
        y += (py - y) * follow
        hero.style.setProperty('--x', x.toFixed(4))
        hero.style.setProperty('--y', y.toFixed(4))
        if (ctx) {
          const t = (now - start) / 1000
          const intro = introSkipped ? 1 : clamp(t / duration)
          draw?.(ctx, t, x, y, progress, intro)
        }
      }
      frame = 0
      if (!still && active && heroVisible) frame = requestAnimationFrame(animate)
    }
    function update() {
      dirty = true
      if (!frame) frame = requestAnimationFrame(animate)
    }
    function resize() {
      if (canvas && ctx) {
        const width = Math.min(1500, Math.round(canvas.clientWidth * Math.min(2, devicePixelRatio)))
        if (canvas.width === width && canvas.height === width && !still && active) {
          update()
          return
        }
        canvas.width = canvas.height = width
        ctx.setTransform(width / 720, 0, 0, width / 720, 0, 0)
        if (still || !active) draw?.(ctx, 2, 0, 0, 0, 1)
      }
      update()
    }
    const observer = new ResizeObserver(resize)
    observer.observe(root)
    layout()
    resize()
    root.addEventListener('focusout', update)
    window.addEventListener('pointermove', pointer)
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', resize)
    // Static canvas labels need a redraw after the web font replaces the fallback.
    if (still) document.fonts?.addEventListener('loadingdone', resize)
    return () => {
      cancelAnimationFrame(frame)
      root.removeEventListener('focusout', update)
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', resize)
      if (still) document.fonts?.removeEventListener('loadingdone', resize)
      window.removeEventListener('pointermove', pointer)
      observer.disconnect()
      root.classList.remove('revealing')
      reveal.disconnect()
      onFilter.disconnect()
    }
  }, [draw, duration, exponent, take, still, active, introSkipped])

  return page
}
