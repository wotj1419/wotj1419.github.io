// Leave room for the sticky header and the visible edges of the card stack.
export function ensureProjectTriggerVisible(trigger: HTMLElement | null, forceCenter = false) {
  if (!trigger) return
  const rect = trigger.getBoundingClientRect()
  if (forceCenter || rect.top < 96 || rect.bottom > innerHeight - 12) {
    trigger.scrollIntoView?.({ behavior: 'instant', block: 'center' })
  }
}
