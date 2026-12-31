import { ProjectCard } from './ProjectCard'
import { projects } from '../../data/projects'

import type { SelectProject } from '../../types/project'

export function ProjectList({ onSelect }: { onSelect: SelectProject }) {
  return (
    <section id="projects" className="projects" aria-labelledby="projects-title">
      <div className="projects-heading">
        <span>FEATURED PROJECTS</span>
        <h2 id="projects-title" tabIndex={-1}>
          주요 프로젝트
        </h2>
        <p>직접 구현한 화면과 그 과정에서 해결한 문제를 소개합니다.</p>
      </div>
      <div
        className="project-list"
        onFocus={(event) => {
          const target = event.target
          if (!target.matches(':focus-visible:not([data-return-focus])')) return
          const rect = target.getBoundingClientRect()
          if (rect.top < 96 || rect.bottom > innerHeight - 12) {
            target.scrollIntoView?.({ behavior: 'instant', block: 'center' })
          }
        }}
      >
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} onSelect={onSelect} />
        ))}
      </div>
    </section>
  )
}
