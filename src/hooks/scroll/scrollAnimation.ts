import { snapConfig, positionTolerance } from './snapConfig'

export function startScrollAnimation(to: number, origin: number, onComplete: () => void) {
  const from = window.scrollY
  if (Math.abs(to - from) <= positionTolerance) return
  const start = performance.now()
  const duration =
    snapConfig.durationMs +
    snapConfig.extraDurationMs * Math.min(1, Math.abs(to - from) / innerHeight)
  function draw(now: number) {
    if (cancelled) return
    const t = Math.max(0, Math.min(1, (now - start) / duration))
    const eased = 1 - (1 - t) ** 3 * (1 + 3 * t)
    window.scrollTo({ top: from + (to - from) * eased, behavior: 'instant' })
    if (t < 1) frameId = requestAnimationFrame(draw)
    else onComplete()
  }
  let cancelled = false
  let frameId = requestAnimationFrame(draw)
  return {
    origin,
    to,
    cancel() {
      cancelled = true
      cancelAnimationFrame(frameId)
    },
  }
}
