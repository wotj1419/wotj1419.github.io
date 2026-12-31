import { useState, useCallback, useRef, useLayoutEffect } from 'react'
import { projects } from '../data/projects'
import type { SelectProject } from '../types/project'
function getProjectFromUrl() {
  return projects.find((project) => location.hash === '#projects/' + project.id)
}

export function useProjectNavigation() {
  const [selectedProject, setSelectedProject] = useState(getProjectFromUrl)
  const projectReturnRef = useRef<{
    top: number
    trigger: string
    width: number
    height: number
    restoration: ScrollRestoration
  } | null>(null)

  useLayoutEffect(() => {
    const syncProjectWithUrl = () => setSelectedProject(getProjectFromUrl())
    window.addEventListener('popstate', syncProjectWithUrl)
    window.addEventListener('hashchange', syncProjectWithUrl)
    return () => {
      window.removeEventListener('popstate', syncProjectWithUrl)
      window.removeEventListener('hashchange', syncProjectWithUrl)
    }
  }, [])

  useLayoutEffect(() => {
    if (selectedProject) {
      window.scrollTo({ top: 0, behavior: 'instant' })
      return
    }
    const saved = projectReturnRef.current
    if (saved) {
      const resized = saved.width !== innerWidth || saved.height !== innerHeight
      const trigger = document.getElementById(saved.trigger)
      if (!resized || !trigger) window.scrollTo({ top: saved.top, behavior: 'instant' })
      // Returning to the visible card is different from tabbing through the stack.
      if (trigger?.closest('.project-list')) {
        trigger.dataset.returnFocus = ''
        trigger.addEventListener('blur', () => delete trigger.dataset.returnFocus, { once: true })
      }
      trigger?.focus({ preventScroll: true })
      const ensureTriggerVisible = (center: boolean) => {
        if (!trigger) return
        const rect = trigger.getBoundingClientRect()
        if (center || rect.top < 96 || rect.bottom > innerHeight - 12) {
          trigger.scrollIntoView?.({ behavior: 'instant', block: 'center' })
        }
      }
      ensureTriggerVisible(resized)
      // Let history traversal and sticky positioning finish before restoring normal anchor navigation.
      const frame = requestAnimationFrame(() => {
        history.scrollRestoration = saved.restoration
        ensureTriggerVisible(false)
      })
      return () => cancelAnimationFrame(frame)
    } else if (location.hash === '#projects') {
      document.getElementById('projects-title')?.focus({ preventScroll: true })
      document.getElementById('projects')?.scrollIntoView?.({ behavior: 'instant' })
    } else if (location.hash) {
      document.getElementById(location.hash.slice(1))?.scrollIntoView?.({ behavior: 'instant' })
    }
  }, [selectedProject])

  const openProject: SelectProject = (id, trigger) => {
    const restoration = history.scrollRestoration
    projectReturnRef.current = {
      top: window.scrollY,
      trigger: trigger.id,
      width: innerWidth,
      height: innerHeight,
      restoration,
    }
    // Only the entry we are leaving should skip the browser's saved scroll position.
    history.scrollRestoration = 'manual'
    history.pushState({ fromPortfolio: true }, '', '#projects/' + id)
    history.scrollRestoration = restoration
    setSelectedProject(getProjectFromUrl())
  }

  const showProjects = useCallback(() => {
    projectReturnRef.current = null
    history.replaceState(null, '', '#projects')
    setSelectedProject(undefined)
  }, [])

  const closeProject = useCallback(() => {
    if (history.state?.fromPortfolio && projectReturnRef.current) {
      history.back()
    } else {
      // A shared detail link may have no portfolio entry to go back to.
      showProjects()
    }
  }, [showProjects])

  return { selectedProject, openProject, showProjects, closeProject }
}
