export function ensureProjectTriggerVisible(trigger: HTMLElement | null, forceCenter = false) {
  if (!trigger) return
  const rect = trigger.getBoundingClientRect()
  const headerBottom = document.querySelector('.mast')?.getBoundingClientRect().bottom ?? 0
  if (forceCenter || rect.top < headerBottom || rect.bottom > innerHeight) {
    trigger.scrollIntoView?.({ behavior: 'instant', block: 'center' })
  }
}
