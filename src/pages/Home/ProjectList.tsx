import { projectTechIconPaths } from '../../data/assets'
import { projects } from '../../data/portfolio'

export type SelectProject = (projectId: string, trigger: HTMLButtonElement) => void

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
          <article className="project-card" key={project.id}>
            <button
              id={project.id + '-preview'}
              className="project-image-button"
              onClick={(event) => onSelect(project.id, event.currentTarget)}
              aria-label={project.title + ' 프로젝트 미리보기 열기'}
            >
              <img
                src={project.heroImage}
                alt={project.title + ' 프로젝트 미리보기'}
                width={project.imageWidth}
                height={project.imageHeight}
                loading="lazy"
                decoding="async"
              />
            </button>
            <div className="project-info">
              <span className="tag">{project.badge}</span>
              <h3>{project.title}</h3>
              <p className={project.award ? 'project-subtitle has-award' : 'project-subtitle'}>
                {project.subtitle}
              </p>
              {project.award && <p className="project-award">수상 내역 · {project.award}</p>}
              <p className="project-description">{project.description}</p>
              {project.highlight && (
                <p className="project-highlight">
                  <span>프로젝트 종료 후 개인 개선</span>
                  <strong>{project.highlight}</strong>
                </p>
              )}
              <div className="project-tech-icons">
                {project.tech.map((tech) => (
                  <img
                    key={tech}
                    src={projectTechIconPaths[tech as keyof typeof projectTechIconPaths]}
                    alt={tech}
                    title={tech}
                    loading="lazy"
                  />
                ))}
              </div>
              <button
                className="detail-button"
                id={project.id + '-detail'}
                onClick={(event) => onSelect(project.id, event.currentTarget)}
              >
                프로젝트 자세히 보기 →
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
