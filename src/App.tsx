import { useCallback, useLayoutEffect, useRef, useState } from 'react'
import { ArrowUp } from 'lucide-react'
import { Awards } from './components/Awards'
import { Contact } from './components/Contact'
import { Experience } from './components/Experience'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { ProjectDetail } from './components/ProjectDetail'
import { Projects, type SelectProject } from './components/Projects'
import { TechStack } from './components/TechStack'
import { projects, type TechCategory } from './data/portfolio'
import { drawHybrid } from './motion/hybrid'
import { usePortfolioMotion } from './motion/usePortfolioMotion'
import './styles.css'
import './motion/portfolio.css'
import './components/hero.css'

function projectFromUrl() {
  return projects.find(project => location.hash === '#projects/' + project.id)
}

const motionKey = 'portfolio-motion'

function initialMotionPaused() {
  const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
  try {
    return reduced || localStorage.getItem(motionKey) === 'paused'
  } catch {
    return reduced
  }
}

export default function App() {
  const [selected, setSelected] = useState(projectFromUrl)
  const [still, setStill] = useState(initialMotionPaused)
  const [category, setCategory] = useState<TechCategory>('전체')
  const [introSkipped, skipIntro] = useState(() => Boolean(location.hash && location.hash !== '#home'))
  const origin = useRef<{
    top: number; trigger: string; width: number; height: number; restoration: ScrollRestoration
  } | null>(null)

  useLayoutEffect(() => {
    const preference = window.matchMedia?.('(prefers-reduced-motion: reduce)')
    const changeMotion = () => {
      skipIntro(true)
      setStill(initialMotionPaused())
    }
    const sync = () => setSelected(projectFromUrl())
    preference?.addEventListener('change', changeMotion)
    window.addEventListener('popstate', sync)
    window.addEventListener('hashchange', sync)
    return () => {
      preference?.removeEventListener('change', changeMotion)
      window.removeEventListener('popstate', sync)
      window.removeEventListener('hashchange', sync)
    }
  }, [])

  useLayoutEffect(() => {
    if (selected) {
      window.scrollTo({ top: 0, behavior: 'instant' })
      return
    }
    const saved = origin.current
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
      const keepVisible = (center: boolean) => {
        if (!trigger) return
        const rect = trigger.getBoundingClientRect()
        if (center || rect.top < 96 || rect.bottom > innerHeight - 12) {
          trigger.scrollIntoView?.({ behavior: 'instant', block: 'center' })
        }
      }
      keepVisible(resized)
      // Let history traversal and sticky positioning finish before restoring normal anchor navigation.
      const frame = requestAnimationFrame(() => {
        history.scrollRestoration = saved.restoration
        keepVisible(false)
      })
      return () => cancelAnimationFrame(frame)
    } else if (location.hash === '#projects') {
      document.getElementById('projects-title')?.focus({ preventScroll: true })
      document.getElementById('projects')?.scrollIntoView?.({ behavior: 'instant' })
    } else if (location.hash) {
      document.getElementById(location.hash.slice(1))?.scrollIntoView?.({ behavior: 'instant' })
    }
  }, [selected])

  const page = usePortfolioMotion({ draw: drawHybrid, duration: 1.9, still, active: !selected, introSkipped })

  const selectProject: SelectProject = (id, trigger) => {
    skipIntro(true)
    const restoration = history.scrollRestoration
    origin.current = { top: window.scrollY, trigger: trigger.id, width: innerWidth, height: innerHeight, restoration }
    // Only the entry we are leaving should skip the browser's saved scroll position.
    history.scrollRestoration = 'manual'
    history.pushState({ fromPortfolio: true }, '', '#projects/' + id)
    history.scrollRestoration = restoration
    setSelected(projectFromUrl())
  }

  const showProjects = useCallback(() => {
    origin.current = null
    history.replaceState(null, '', '#projects')
    setSelected(undefined)
  }, [])

  const closeProject = useCallback(() => {
    if (history.state?.fromPortfolio && origin.current) {
      history.back()
    } else {
      // A shared detail link may have no portfolio entry to go back to.
      showProjects()
    }
  }, [showProjects])

  if (selected) return <ProjectDetail key={selected.id} project={selected} onClose={closeProject} onList={showProjects} still={still} />

  return (
    <div ref={page} className={'portfolio scene-hybrid stacked scan' + (still ? ' still' : '')}>
      <div className="paper" aria-hidden="true" />
      <Header />
      <main id="home">
        <Hero still={still} introSkipped={introSkipped} onToggle={() => {
          skipIntro(true)
          setStill(!still)
          try {
            if (still) localStorage.removeItem(motionKey)
            else localStorage.setItem(motionKey, 'paused')
          } catch {
            // The toggle still works when browser storage is unavailable.
          }
        }} />
        <Projects onSelect={selectProject} />
        <TechStack selected={category} onSelect={setCategory} />
        <Experience />
        <Awards onSelect={selectProject} />
        <Contact>
          <a className="top-link" href="#home">처음으로 <ArrowUp size={16} /></a>
        </Contact>
      </main>
    </div>
  )
}
