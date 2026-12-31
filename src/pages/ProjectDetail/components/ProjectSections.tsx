import { ArrowRight, ExternalLink } from 'lucide-react'
import { technologyIcons } from '../../../data/assets'
import type { Project, DetailTechnology } from '../../../types/project'
import './project-sections.css'

const parts = {
  '프로젝트 개요': '01',
  '기술 스택': '02',
  '주요 구현': '03',
  트러블슈팅: '04',
  회고: '05',
}

export function ProjectHeading({ title }: { title: keyof typeof parts }) {
  return (
    <h2 className="project-part">
      <span aria-hidden="true">{parts[title]}</span>
      {title}
    </h2>
  )
}

type FlowStep = [label: string, value: string]

export function StateFlow({ steps }: { steps: [FlowStep, FlowStep, FlowStep] }) {
  return (
    <dl className="state-flow">
      {steps.map(([label, value], index) => (
        <div key={label}>
          <dt>
            {index > 0 && <ArrowRight aria-hidden="true" size={15} />}
            {label}
          </dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  )
}

const icons: Partial<Record<DetailTechnology, string>> = technologyIcons
export function ProjectStack({
  project,
  additional,
}: {
  project: Project
  additional: DetailTechnology[]
}) {
  return (
    <div className="project-stack">
      <ProjectHeading title="기술 스택" />
      <ul aria-label="사용 기술">
        {[...project.technologies, ...additional].map((tech) => (
          <li key={tech}>
            {icons[tech] && <img src={icons[tech]} alt={tech} width="18" height="18" />}
            <span aria-hidden={!!icons[tech]}>{tech}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function CodeLink({ href, label }: { href: string; label: string }) {
  return (
    <a className="project-source" href={href} target="_blank" rel="noreferrer">
      {label} 코드 보기 <ExternalLink size={15} />
    </a>
  )
}
