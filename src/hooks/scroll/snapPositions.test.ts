import { expect, it, vi, afterEach } from 'vitest'
import { readingRange, isInRange, getTouchTarget } from './snapPositions'

afterEach(() => {
  vi.unstubAllGlobals()
})
it('keeps a short section at one stop and a tall section freely readable', () => {
  vi.stubGlobal('innerHeight', 800)
  expect(readingRange(100, 700)).toEqual({ start: 100, end: 100 })
  const section = readingRange(100, 1300)
  expect(section.end).toBe(512)
  expect(isInRange(section, 514)).toBe(true)
  expect(isInRange(section, 515)).toBe(false)
  expect(getTouchTarget([section], 400, false)).toBeUndefined()
})
it('settles only near a gap edge and gives fast swipes more room', () => {
  vi.stubGlobal('innerHeight', 800)
  const ranges = [
    { start: 0, end: 200 },
    { start: 700, end: 700 },
  ]
  expect(getTouchTarget(ranges, 350, false)).toBe(200)
  expect(getTouchTarget(ranges, 350, true)).toBeUndefined()
  expect(getTouchTarget(ranges, 630, true)).toBe(700)
  expect(getTouchTarget(ranges, 450, false)).toBeUndefined()
})
