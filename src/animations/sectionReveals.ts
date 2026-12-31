export function observeSectionReveals(root: HTMLElement, isMotionPaused: boolean) {
  const targets = root.querySelectorAll<HTMLElement>(
    '.projects-heading, .tech-heading, .section-heading, .awards-heading, .timeline-item, .award-card, .contact, .tech-grid li',
  )
  root.classList.toggle('revealing', !isMotionPaused)
  const revealObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) entry.target.classList.add('on-stage')
        else if (entry.boundingClientRect.top >= innerHeight)
          entry.target.classList.remove('on-stage')
      }
    },
    { threshold: 0.06 },
  )
  targets.forEach((el) => revealObserver.observe(el))
  const grid = root.querySelector('.tech-grid')!
  const gridObserver = new MutationObserver((records) => {
    for (const record of records)
      record.removedNodes.forEach((node) => {
        if (node instanceof Element) revealObserver.unobserve(node)
      })
    grid.querySelectorAll('li').forEach((el) => revealObserver.observe(el))
  })
  gridObserver.observe(grid, { childList: true })
  return () => {
    root.classList.remove('revealing')
    revealObserver.disconnect()
    gridObserver.disconnect()
  }
}
