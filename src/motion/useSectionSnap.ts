import { useEffect } from 'react'

const tolerance = 2
type Stop = { start: number; end: number }

function sectionTop(section: HTMLElement) {
  const margin = parseFloat(getComputedStyle(section).scrollMarginTop) || 0
  return section.getBoundingClientRect().top + window.scrollY - margin
}

function readingStop(start: number, bottom: number): Stop {
  return { start, end: Math.max(start, bottom + 12 - innerHeight) }
}

function createSnapStopCalculator() {
  const hero = document.querySelector<HTMLElement>('.home-intro')
  const projects = document.getElementById('projects')
  const list = projects?.querySelector<HTMLElement>('.project-list')
  const headerElement = document.querySelector<HTMLElement>('.mast')
  const tech = document.getElementById('tech')
  const grid = tech?.querySelector<HTMLElement>('.tech-grid')
  const experience = document.getElementById('experience')
  const timeline = experience?.querySelector<HTMLElement>('.timeline')
  const awards = document.getElementById('awards')
  const awardCard = awards?.querySelector<HTMLElement>('.award-card')
  const contact = document.getElementById('contact')
  if (
    !hero ||
    !projects ||
    !list ||
    !headerElement ||
    !tech ||
    !grid ||
    !experience ||
    !timeline ||
    !awards ||
    !awardCard ||
    !contact
  )
    return

  // Recompute on demand so wrapping, mobile chrome and Tech filters can change the stops.
  return () => {
    const y = window.scrollY
    const heroBottom = hero.offsetHeight - (parseFloat(getComputedStyle(hero).paddingBottom) || 0)
    const heading = sectionTop(projects)
    const stops = [readingStop(0, heroBottom), { start: heading, end: heading }]
    const gap = parseFloat(getComputedStyle(list).rowGap) || 0
    const inset = headerElement.offsetHeight + 24
    // Measure in normal flow. Pinned cards and reveal transforms move their rectangles.
    let top = list.getBoundingClientRect().top + y
    for (const card of list.querySelectorAll<HTMLElement>('.project-card')) {
      const stickyTop = parseFloat(getComputedStyle(card).top) || 0
      const start = top - Math.max(inset, stickyTop)
      const bottom = top + card.offsetHeight
      stops.push(readingStop(start, bottom))
      top = bottom + gap
    }
    const pageEnd = document.documentElement.scrollHeight - innerHeight
    const footer = Math.min(sectionTop(contact), pageEnd)
    stops.push(
      readingStop(sectionTop(tech), grid.getBoundingClientRect().bottom + y),
      readingStop(sectionTop(experience), timeline.getBoundingClientRect().bottom + y),
      readingStop(
        Math.min(sectionTop(awards), footer),
        awardCard.getBoundingClientRect().bottom + y,
      ),
      { start: footer, end: Math.max(footer, pageEnd) },
    )
    return stops
  }
}

function contains(stop: Stop, y: number) {
  return y >= stop.start - tolerance && y <= stop.end + tolerance
}

// Native touch scrolling owns the entire gesture, including inertia. Only settle in a gap.
function getTouchTarget(stops: Stop[], y: number, fast: boolean) {
  if (stops.some((stop) => contains(stop, y))) return
  const before = stops
    .slice()
    .reverse()
    .find((stop) => stop.end < y)
  const after = stops.find((stop) => stop.start > y)
  if (!before || !after) return
  const nearest = y - before.end < after.start - y ? before.end : after.start
  const radius = fast ? Math.min(96, innerHeight * 0.14) : Math.min(180, innerHeight * 0.24)
  if (Math.abs(nearest - y) > radius) return
  return nearest
}

export function useSectionSnap(isMotionPaused: boolean) {
  useEffect(() => {
    if (isMotionPaused) return
    const measure = createSnapStopCalculator()
    if (!measure) return

    let motion: { origin: number; to: number; frame: number } | undefined
    let accumulatedWheelDelta = 0
    let lastWheelTime = -Infinity
    let momentumDirection = 0
    let touchStartInfo: { x: number; y: number; time: number; scroll: number } | undefined
    let settling: { fast: boolean } | undefined
    let settleTimer = 0

    function cancelTouch() {
      window.clearTimeout(settleTimer)
      touchStartInfo = undefined
      settling = undefined
    }

    function cancelInteraction() {
      if (motion) cancelAnimationFrame(motion.frame)
      motion = undefined
      accumulatedWheelDelta = momentumDirection = 0
      cancelTouch()
    }

    function animateScrollTo(to: number, origin = window.scrollY) {
      const from = window.scrollY
      if (Math.abs(to - from) <= tolerance) return
      const start = performance.now()
      const duration = 500 + 160 * Math.min(1, Math.abs(to - from) / innerHeight)
      function draw(now: number) {
        if (!motion) return
        const t = Math.max(0, Math.min(1, (now - start) / duration))
        const eased = 1 - (1 - t) ** 3 * (1 + 3 * t)
        window.scrollTo({ top: from + (to - from) * eased, behavior: 'instant' })
        if (t < 1) motion.frame = requestAnimationFrame(draw)
        else motion = undefined
      }
      motion = { origin, to, frame: requestAnimationFrame(draw) }
    }

    const handleWheel = (event: WheelEvent) => {
      if (
        event.defaultPrevented ||
        !event.cancelable ||
        event.ctrlKey ||
        event.metaKey ||
        event.altKey ||
        event.shiftKey ||
        Math.abs(event.deltaX) >= Math.abs(event.deltaY)
      )
        return

      cancelTouch()
      const now = performance.now()
      const pause = now - lastWheelTime
      lastWheelTime = now
      const delta =
        event.deltaY * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? innerHeight : 1)
      const direction = Math.sign(delta)
      if (motion) {
        event.preventDefault()
        if (direction !== Math.sign(motion.to - motion.origin) && Math.abs(delta) >= 3) {
          const { origin, to } = motion
          cancelInteraction()
          animateScrollTo(origin, to)
        } else {
          momentumDirection = direction
        }
        return
      }

      // Suppress the tail of a gesture, but never hold a new opposite-direction input.
      if (momentumDirection === direction && pause < 100) {
        event.preventDefault()
        return
      }
      momentumDirection = 0
      const y = window.scrollY
      const down = delta > 0
      if (!down && y <= tolerance) {
        accumulatedWheelDelta = 0
        return
      }
      const stops = measure()
      const current = stops.find((stop) => contains(stop, y))
      if (current && (down ? y < current.end - tolerance : y > current.start + tolerance)) {
        accumulatedWheelDelta = 0
        const edge = down ? current.end : current.start
        if (Math.abs(edge - y) <= Math.abs(delta)) {
          event.preventDefault()
          if (down) {
            momentumDirection = direction
            window.scrollTo({ top: edge, behavior: 'instant' })
          } else animateScrollTo(edge)
        }
        return
      }

      const next = down
        ? stops.find((stop) => stop.start > y + tolerance)?.start
        : stops.reverse().find((stop) => stop.end < y - tolerance)?.end
      if (next === undefined) return
      event.preventDefault()
      if (pause > 200 || accumulatedWheelDelta * delta < 0) accumulatedWheelDelta = 0
      accumulatedWheelDelta += delta
      // Fine pixel deltas arrive in bursts; line/page input represents discrete steps.
      const fine = event.deltaMode === 0 && (Math.abs(delta) < 32 || !Number.isInteger(delta))
      if (Math.abs(accumulatedWheelDelta) < (fine ? 36 : 48)) return
      accumulatedWheelDelta = 0
      if (fine) momentumDirection = direction
      animateScrollTo(next)
    }

    const scheduleSettle = () => {
      if (!settling) return
      window.clearTimeout(settleTimer)
      settleTimer = window.setTimeout(() => {
        if (!settling) return
        const target = getTouchTarget(measure(), window.scrollY, settling.fast)
        settling = undefined
        if (target !== undefined) animateScrollTo(target)
      }, 140)
    }

    function handleTouchStart(event: TouchEvent) {
      cancelInteraction()
      if (event.touches.length !== 1) return
      const point = event.touches[0]
      touchStartInfo = {
        x: point.clientX,
        y: point.clientY,
        time: performance.now(),
        scroll: window.scrollY,
      }
    }

    function handleTouchEnd(event: TouchEvent) {
      const start = touchStartInfo
      touchStartInfo = undefined
      if (!start || event.touches.length || !event.changedTouches.length) return
      const point = event.changedTouches[0]
      const travel = Math.abs(point.clientY - start.y)
      if (
        travel < 12 ||
        travel <= Math.abs(point.clientX - start.x) ||
        Math.abs(window.scrollY - start.scroll) < 3 ||
        (window.visualViewport?.scale ?? 1) > 1
      )
        return
      settling = { fast: travel > performance.now() - start.time }
      scheduleSettle()
    }

    let width = innerWidth
    function resize() {
      // Mobile browser controls change height during a swipe.
      if (width !== innerWidth || motion) cancelInteraction()
      width = innerWidth
    }

    const listeners = new AbortController()
    const passive = { passive: true, signal: listeners.signal }
    window.addEventListener('wheel', handleWheel, { passive: false, signal: listeners.signal })
    window.addEventListener('touchstart', handleTouchStart, passive)
    window.addEventListener('touchend', handleTouchEnd, passive)
    window.addEventListener('touchcancel', cancelInteraction, passive)
    window.addEventListener('scroll', scheduleSettle, passive)
    window.addEventListener('resize', resize, passive)
    window.addEventListener('keydown', cancelInteraction, passive)
    window.addEventListener('pointerdown', cancelInteraction, passive)
    return () => {
      listeners.abort()
      cancelInteraction()
    }
  }, [isMotionPaused])
}
