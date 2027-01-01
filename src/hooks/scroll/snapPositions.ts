import { positionTolerance } from './snapConfig'

type SnapRange = { start: number; end: number }

function sectionTop(section: HTMLElement) {
  const margin = parseFloat(getComputedStyle(section).scrollMarginTop) || 0
  return section.getBoundingClientRect().top + window.scrollY - margin
}

export function readingRange(start: number, bottom: number): SnapRange {
  return { start, end: Math.max(start, bottom + 12 - innerHeight) }
}

export function createSnapRangeCalculator() {
  const hero = document.querySelector<HTMLElement>('.home-intro')
  const projects = document.getElementById('projects')
  const projectsHeading = projects?.querySelector<HTMLElement>('.projects-heading')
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
    !projectsHeading ||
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
    const stops = [readingRange(0, heroBottom), { start: heading, end: heading }]
    const gap = parseFloat(getComputedStyle(list).rowGap) || 0
    // The gap above the first card must fit behind the header at its own snap.
    const headingGap = parseFloat(getComputedStyle(projectsHeading).marginBottom)
    const cardGap = 24
    const firstGap = Number.isFinite(headingGap) ? Math.min(headingGap, cardGap) : cardGap
    const headerHeight = headerElement.offsetHeight
    // Measure in normal flow. Pinned cards and reveal transforms move their rectangles.
    let top = list.getBoundingClientRect().top + y
    for (const card of list.querySelectorAll<HTMLElement>('.project-card')) {
      const stickyTop = parseFloat(getComputedStyle(card).top) || 0
      const inset = headerHeight + (card === list.firstElementChild ? firstGap : cardGap)
      const start = top - Math.max(inset, stickyTop)
      const bottom = top + card.offsetHeight
      stops.push(readingRange(start, bottom))
      top = bottom + gap
    }
    const pageEnd = document.documentElement.scrollHeight - innerHeight
    const footer = Math.min(sectionTop(contact), pageEnd)
    stops.push(
      readingRange(sectionTop(tech), grid.getBoundingClientRect().bottom + y),
      readingRange(sectionTop(experience), timeline.getBoundingClientRect().bottom + y),
      readingRange(
        Math.min(sectionTop(awards), footer),
        awardCard.getBoundingClientRect().bottom + y,
      ),
      { start: footer, end: Math.max(footer, pageEnd) },
    )
    return stops
  }
}

export function isInRange(stop: SnapRange, y: number) {
  return y >= stop.start - positionTolerance && y <= stop.end + positionTolerance
}

// Native touch scrolling owns the entire gesture, including inertia. Only settle in a gap.
export function getTouchTarget(stops: SnapRange[], y: number, fast: boolean) {
  if (stops.some((stop) => isInRange(stop, y))) return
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
