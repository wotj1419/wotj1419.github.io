import { clampProgress } from './clampProgress'

export function createCardStackUpdater(
  root: HTMLElement,
  isMotionPaused: boolean,
  exponent: number,
) {
  const cards = Array.from(root.querySelectorAll<HTMLElement>('.project-card'))
  const covers = cards.map((card) => card.querySelector<HTMLElement>('.project-image-button'))
  return (viewportHeight: number) => {
    const rects = cards.map((card) => card.getBoundingClientRect())
    const heights = cards.map((card) => card.offsetHeight)
    // On stacked mobile layouts, finish the wipe as the photo enters the viewport.
    const coverHeights = innerWidth <= 760 ? covers.map((cover) => cover?.offsetHeight) : []
    cards.forEach((card, index) => {
      const rect = rects[index]
      const distance = Math.min(
        viewportHeight * 0.63,
        rect.height * 0.95,
        coverHeights[index] || Infinity,
      )
      const amount =
        isMotionPaused || !distance ? 1 : clampProgress((viewportHeight - rect.top) / distance)
      const next = rects[index + 1]
      const covered =
        !isMotionPaused && next && rect.height
          ? clampProgress((rect.bottom - next.top) / rect.height)
          : 0
      card.style.setProperty('--in', String(1 - (1 - amount) ** exponent))
      card.style.setProperty('--covered', String(covered))
      card.style.setProperty('--i', String(index))
      card.classList.toggle('pinnable', heights[index] < viewportHeight - 195 && !isMotionPaused)
    })
  }
}
