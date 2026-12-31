import { ArrowUp } from 'lucide-react'
import { Awards } from './Awards'
import { Contact } from './Contact'
import { Experience } from './Experience'
import { Header } from '../../components/layout/Header'
import { Hero } from './Hero'
import { ProjectList } from './ProjectList'
import { TechStack } from './TechStack'
import { useSectionSnap } from '../../hooks/scroll/useSectionSnap'
import type { TechCategory } from '../../data/technologies'
import type { SelectProject } from '../../types/project'

type HomePageProps = {
  pageRef: React.Ref<HTMLDivElement>
  isMotionPaused: boolean
  introSkipped: boolean
  onToggle: () => void
  onSelectProject: SelectProject
  selectedTechCategory: TechCategory
  onSelectCategory: (category: TechCategory) => void
}
export function HomePage({
  pageRef,
  isMotionPaused,
  introSkipped,
  onToggle,
  onSelectProject,
  selectedTechCategory,
  onSelectCategory,
}: HomePageProps) {
  useSectionSnap(isMotionPaused)
  return (
    <div
      ref={pageRef}
      className={'portfolio scene-hybrid stacked scan' + (isMotionPaused ? ' still' : '')}
    >
      <div className="paper" aria-hidden="true" />
      <Header />
      <main id="home">
        <Hero isMotionPaused={isMotionPaused} introSkipped={introSkipped} onToggle={onToggle} />
        <ProjectList onSelect={onSelectProject} />
        <TechStack selected={selectedTechCategory} onSelect={onSelectCategory} />
        <Experience />
        <Awards onSelect={onSelectProject} />
        <Contact>
          <a className="top-link" href="#home">
            처음으로 <ArrowUp size={16} />
          </a>
        </Contact>
      </main>
    </div>
  )
}
