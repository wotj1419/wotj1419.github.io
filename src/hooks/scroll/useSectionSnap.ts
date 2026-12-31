import { useEffect } from 'react'
import { snapConfig, positionTolerance } from './snapConfig'
import { createSnapRangeCalculator, getTouchTarget, isInRange } from './snapPositions'
import { startScrollAnimation } from './scrollAnimation'

export function useSectionSnap(isMotionPaused: boolean) {
  useEffect(() => {
    if (isMotionPaused) return
    const measure = createSnapRangeCalculator()
    if (!measure) return

    let motion: ReturnType<typeof startScrollAnimation>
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
      motion?.cancel()
      motion = undefined
      accumulatedWheelDelta = momentumDirection = 0
      cancelTouch()
    }

    function animateScrollTo(to: number, origin = window.scrollY) {
      motion = startScrollAnimation(to, origin, () => {
        motion = undefined
      })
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
        event.deltaY *
        (event.deltaMode === 1 ? snapConfig.lineHeight : event.deltaMode === 2 ? innerHeight : 1)
      const direction = Math.sign(delta)
      if (motion) {
        event.preventDefault()
        if (
          direction !== Math.sign(motion.to - motion.origin) &&
          Math.abs(delta) >= snapConfig.reverseThreshold
        ) {
          const { origin, to } = motion
          cancelInteraction()
          animateScrollTo(origin, to)
        } else {
          momentumDirection = direction
        }
        return
      }

      // Suppress the tail of a gesture, but never hold a new opposite-direction input.
      if (momentumDirection === direction && pause < snapConfig.momentumTimeoutMs) {
        event.preventDefault()
        return
      }
      momentumDirection = 0
      const y = window.scrollY
      const down = delta > 0
      if (!down && y <= positionTolerance) {
        accumulatedWheelDelta = 0
        return
      }
      const stops = measure()
      const current = stops.find((stop) => isInRange(stop, y))
      if (
        current &&
        (down ? y < current.end - positionTolerance : y > current.start + positionTolerance)
      ) {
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
        ? stops.find((stop) => stop.start > y + positionTolerance)?.start
        : stops.reverse().find((stop) => stop.end < y - positionTolerance)?.end
      if (next === undefined) return
      event.preventDefault()
      if (pause > snapConfig.wheelResetMs || accumulatedWheelDelta * delta < 0)
        accumulatedWheelDelta = 0
      accumulatedWheelDelta += delta
      // Fine pixel deltas arrive in bursts; line/page input represents discrete steps.
      const fine =
        event.deltaMode === 0 &&
        (Math.abs(delta) < snapConfig.fineDeltaLimit || !Number.isInteger(delta))
      if (
        Math.abs(accumulatedWheelDelta) <
        (fine ? snapConfig.fineWheelThreshold : snapConfig.wheelThreshold)
      )
        return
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
      }, snapConfig.touchSettleDelayMs)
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
        travel < snapConfig.minimumSwipe ||
        travel <= Math.abs(point.clientX - start.x) ||
        Math.abs(window.scrollY - start.scroll) < snapConfig.minimumScroll ||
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
