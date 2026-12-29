import { useEffect, useRef } from 'react'
import { ArrowLeft, PanelsTopLeft, Trophy, X } from 'lucide-react'
import { ProjectHeading, ProjectStack } from './ProjectSections'
import { AnviDetail } from './AnviDetail'
import type { Project } from '../data/portfolio'
import { ItdaDetail } from './ItdaDetail'
import { AlmangDetail } from './AlmangDetail'

const extraTech: Record<string, string[]> = {
  itda: ['Vue Flow'],
  almang: ['TanStack Query', 'Axios'],
  anvi: ['Jetpack Compose', 'CameraX'],
}

type ProjectDetailProps = { project: Project; onClose: () => void }

export function ProjectDetail({ project, onClose }: ProjectDetailProps) {
  const dialogRef = useRef<HTMLDivElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const previousBodyOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    const handleKeyDown = (event: KeyboardEvent) => {
      if (dialogRef.current?.querySelector('dialog[open]')) return
      if (event.key === 'Escape') {
        onClose()
        return
      }

      if (event.key !== 'Tab') return

      const dialog = dialogRef.current
      if (!dialog) return

      const focusableElements = Array.from(dialog.querySelectorAll<HTMLElement>(
        'a[href], summary, video[controls], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
      ))
      const firstFocusableElement = focusableElements[0]
      const lastFocusableElement = focusableElements[focusableElements.length - 1]

      if (!firstFocusableElement || !lastFocusableElement) {
        event.preventDefault()
        return
      }

      const activeElement = document.activeElement
      if (event.shiftKey && (activeElement === firstFocusableElement || !dialog.contains(activeElement))) {
        event.preventDefault()
        lastFocusableElement.focus()
      } else if (!event.shiftKey && (activeElement === lastFocusableElement || !dialog.contains(activeElement))) {
        event.preventDefault()
        firstFocusableElement.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousBodyOverflow
    }
  }, [onClose])

  const Detail = project.id === 'itda' ? ItdaDetail : project.id === 'almang' ? AlmangDetail : AnviDetail
  return (
    <div ref={dialogRef} className="project-detail" role="dialog" aria-modal="true" aria-label={project.title + ' 프로젝트 상세'}>
      <main className={'project-page ' + project.id}>
        <div className="project-bar">
          <strong><PanelsTopLeft size={18} />{project.role}</strong>
          <button ref={closeButtonRef} onClick={onClose} aria-label="프로젝트 상세 닫기"><X /></button>
        </div>
        <header>
          <h1>{project.title}<span>{project.subtitle}</span></h1>
          <ProjectHeading title="프로젝트 개요" />
          <p>{project.intro}</p>
          <p className="project-work">{project.work}</p>
          <div className="project-meta">
            <span>{project.period}</span><span>{project.team}</span>
            {project.award && <strong><Trophy size={16} />{project.award}</strong>}
          </div>
        </header>
        <ProjectStack project={project} additional={extraTech[project.id]} />
        <ProjectHeading title="주요 구현" />
        <Detail project={project} />
        <footer>
          <button className="project-return" onClick={onClose}><ArrowLeft size={16} />프로젝트 목록으로</button>
        </footer>
      </main>
    </div>
  )
}
