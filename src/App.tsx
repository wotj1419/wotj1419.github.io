import { useState } from 'react'
import { useMotionPreference } from './hooks/useMotionPreference'
import { useProjectNavigation } from './hooks/useProjectNavigation'
import { HomePage } from './pages/Home/HomePage'
import { ProjectDetailPage } from './pages/ProjectDetail/ProjectDetailPage'
import type { TechCategory } from './data/technologies'
import { drawHeroCanvas } from './animations/heroCanvas'
import { usePortfolioMotion } from './animations/usePortfolioMotion'
import './styles/global.css'
import './pages/Home/styles/HomePage.css'
import './pages/Home/Hero.css'

export default function App() {
  const { selectedProject, openProject, showProjects, closeProject } = useProjectNavigation()
  const { isMotionPaused, introSkipped, skipIntro, toggleMotion } = useMotionPreference()
  const [selectedTechCategory, setSelectedTechCategory] = useState<TechCategory>('전체')
  const pageRef = usePortfolioMotion({
    draw: drawHeroCanvas,
    introDurationSeconds: 1.9,
    isMotionPaused,
    isActive: !selectedProject,
    introSkipped,
  })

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
    <HomePage
      pageRef={pageRef}
      isMotionPaused={isMotionPaused}
      introSkipped={introSkipped}
      onToggle={toggleMotion}
      onSelectProject={(id, trigger) => {
        skipIntro()
        openProject(id, trigger)
      }}
      selectedTechCategory={selectedTechCategory}
      onSelectCategory={setSelectedTechCategory}
    />
  )
}
