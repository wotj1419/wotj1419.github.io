import { technologyIcons } from '../../data/assets'
import type { Project, SelectProject } from '../../types/project'

export function ProjectCard({ project, onSelect }: { project: Project; onSelect: SelectProject }) {
  return (
    <article className="project-card">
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
          {project.technologies.map((tech) => (
            <img key={tech} src={technologyIcons[tech]} alt={tech} title={tech} loading="lazy" />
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
  )
}
