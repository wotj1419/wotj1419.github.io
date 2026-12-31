import { clampProgress } from './clampProgress'

export function createContactLayoutUpdater(root: HTMLElement, isMotionPaused: boolean) {
  const footer = root.querySelector<HTMLElement>('#home > #contact')
  const panel = footer?.querySelector<HTMLElement>('.contact')
  const mast = root.querySelector<HTMLElement>('.mast')
  const awards = root.querySelector<HTMLElement>('#awards')
  const links = panel?.querySelector<HTMLElement>('.contact-links')
  return (viewportHeight: number) => {
    if (footer && panel && mast && awards && links) {
      // Keep the whole link group together at the Awards stop. Re-center at Contact.
      const top = footer.getBoundingClientRect().top
      const margin = parseFloat(getComputedStyle(awards).scrollMarginTop) || 0
      const previewTop = top - awards.getBoundingClientRect().top + margin
      const room = viewportHeight - previewTop - links.offsetTop
      const inset =
        room >= links.offsetHeight + 36
          ? Math.min(48, room - links.offsetHeight - 12)
          : Math.max(48, room + 12)
      const fraction = clampProgress(
        (top - mast.offsetHeight) / Math.max(1, previewTop - mast.offsetHeight),
      )
      const shift = Math.min(0, inset - panel.offsetTop) * fraction
      footer.style.setProperty('--contact-shift', (isMotionPaused ? 0 : shift) + 'px')
    }
  }
}
