import { useCallback, useLayoutEffect, useRef, useState } from 'react'
import { ArrowUp } from 'lucide-react'
import { Awards } from './pages/Home/Awards'
import { Contact } from './pages/Home/Contact'
import { Experience } from './pages/Home/Experience'
import { Header } from './components/layout/Header'
import { Hero } from './pages/Home/Hero'
import { ProjectDetailPage } from './pages/ProjectDetail/ProjectDetailPage'
import { ProjectList } from './pages/Home/ProjectList'
import { TechStack } from './pages/Home/TechStack'
import { projects } from './data/projects'
import type { TechCategory } from './data/technologies'
import type { SelectProject } from './types/project'
import { drawHybrid } from './animations/heroCanvas'
import { usePortfolioMotion } from './animations/usePortfolioMotion'
import './styles/global.css'
import './pages/Home/styles/HomePage.css'
import './pages/Home/Hero.css'

function getProjectFromUrl() {
  return projects.find((project) => location.hash === '#projects/' + project.id)
}

const motionKey = 'portfolio-motion'

function getInitialMotionPreference() {
  const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
  try {
    return reduced || localStorage.getItem(motionKey) === 'paused'
  } catch {
    return reduced
  }
}

export default function App() {
  const [selectedProject, setSelectedProject] = useState(getProjectFromUrl)
  const [isMotionPaused, setMotionPaused] = useState(getInitialMotionPreference)
  const [selectedTechCategory, setSelectedTechCategory] = useState<TechCategory>('전체')
  const [introSkipped, setIntroSkipped] = useState(() =>
    Boolean(location.hash && location.hash !== '#home'),
  )
  const projectReturnRef = useRef<{
    top: number
    trigger: string
    width: number
    height: number
    restoration: ScrollRestoration
  } | null>(null)

  useLayoutEffect(() => {
    const preference = window.matchMedia?.('(prefers-reduced-motion: reduce)')
    const changeMotion = () => {
      setIntroSkipped(true)
      setMotionPaused(getInitialMotionPreference())
    }
    const syncProjectWithUrl = () => setSelectedProject(getProjectFromUrl())
    preference?.addEventListener('change', changeMotion)
    window.addEventListener('popstate', syncProjectWithUrl)
    window.addEventListener('hashchange', syncProjectWithUrl)
    return () => {
      preference?.removeEventListener('change', changeMotion)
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

  const pageRef = usePortfolioMotion({
    draw: drawHybrid,
    duration: 1.9,
    still: isMotionPaused,
    active: !selectedProject,
    introSkipped,
  })

  const openProject: SelectProject = (id, trigger) => {
    setIntroSkipped(true)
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

  if (selectedProject)
    return (
      <ProjectDetailPage
        key={selectedProject.id}
        project={selectedProject}
        onClose={closeProject}
        onList={showProjects}
        still={isMotionPaused}
      />
    )

  return (
    <div
      ref={pageRef}
      className={'portfolio scene-hybrid stacked scan' + (isMotionPaused ? ' still' : '')}
    >
      <div className="paper" aria-hidden="true" />
      <Header />
      <main id="home">
        <Hero
          isMotionPaused={isMotionPaused}
          introSkipped={introSkipped}
          onToggle={() => {
            setIntroSkipped(true)
            setMotionPaused(!isMotionPaused)
            try {
              if (isMotionPaused) localStorage.removeItem(motionKey)
              else localStorage.setItem(motionKey, 'paused')
            } catch {
              // The toggle still works when browser storage is unavailable.
            }
          }}
        />
        <ProjectList onSelect={openProject} />
        <TechStack selected={selectedTechCategory} onSelect={setSelectedTechCategory} />
        <Experience />
        <Awards onSelect={openProject} />
        <Contact>
          <a className="top-link" href="#home">
            처음으로 <ArrowUp size={16} />
          </a>
        </Contact>
      </main>
    </div>
  )
}
