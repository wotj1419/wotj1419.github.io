import { useCallback, useLayoutEffect, useRef, useState } from 'react'
import { Awards } from './components/Awards'
import { Contact } from './components/Contact'
import { Experience } from './components/Experience'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { ProjectDetail } from './components/ProjectDetail'
import { Projects, type SelectProject } from './components/Projects'
import { TechStack } from './components/TechStack'
import { projects } from './data/portfolio'
import './styles.css'

function projectFromUrl() {
  return projects.find(project => location.hash === '#projects/' + project.id)
}

export default function App() {
  const [selected, setSelected] = useState(projectFromUrl)
  const origin = useRef<{ top: number; trigger: string } | null>(null)

  useLayoutEffect(() => {
    const sync = () => setSelected(projectFromUrl())
    window.addEventListener('popstate', sync)
    window.addEventListener('hashchange', sync)
    return () => {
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
      window.scrollTo({ top: saved.top, behavior: 'instant' })
      document.getElementById(saved.trigger)?.focus({ preventScroll: true })
    } else if (location.hash) {
      document.getElementById(location.hash.slice(1))?.scrollIntoView?.({ behavior: 'instant' })
    }
  }, [selected])

  const selectProject: SelectProject = (id, trigger) => {
    origin.current = { top: window.scrollY, trigger: trigger.id }
    history.pushState({ fromPortfolio: true }, '', '#projects/' + id)
    setSelected(projectFromUrl())
  }

  const closeProject = useCallback(() => {
    if (history.state?.fromPortfolio && origin.current) {
      history.back()
    } else {
      // A shared detail link may have no portfolio entry to go back to.
      history.replaceState(null, '', '#projects')
      setSelected(undefined)
    }
  }, [])

  if (selected) return <ProjectDetail key={selected.id} project={selected} onClose={closeProject} />

  return (
    <>
      <Header />
      <main id="home">
        <Hero />
        <Projects onSelect={selectProject} />
        <TechStack />
        <Experience />
        <Awards onSelect={selectProject} />
        <Contact />
      </main>
    </>
  )
}
