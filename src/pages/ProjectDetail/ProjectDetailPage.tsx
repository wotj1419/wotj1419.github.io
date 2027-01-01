import { useEffect, useRef } from 'react'
import {
  ArrowDownRight,
  ArrowLeft,
  CalendarDays,
  PanelsTopLeft,
  Trophy,
  Users,
  X,
} from 'lucide-react'
import { ProjectHeading, ProjectStack } from './components/ProjectSections'
import { AnviDetail } from './anvi/AnviDetail'
import type { Project, ProjectId, DetailTechnology } from '../../types/project'
import { ItdaDetail } from './itda/ItdaDetail'
import { AlmangDetail } from './almang/AlmangDetail'
import './ProjectDetailPage.css'

type DetailConfig = {
  Detail: React.ComponentType
  tech: DetailTechnology[]
  image: string
  width: number
  height: number
  toolbar: string
  action: string
  shortcut: string
}
const projectDetailConfig = {
  itda: {
    Detail: ItdaDetail,
    tech: ['Vue Flow'],
    image: '/assets/itda/editor.png',
    width: 1558,
    height: 763,
    toolbar: 'ITDA / SCENE EDITOR',
    action: '씬 편집기 둘러보기',
    shortcut: '미리보기와 확정 비교',
  },
  almang: {
    Detail: AlmangDetail,
    tech: ['TanStack Query', 'Axios'],
    image: '/assets/almang/auction.png',
    width: 900,
    height: 926,
    toolbar: '점주 / 직원',
    action: '대타 경매 둘러보기',
    shortcut: '시급 입력 4단계 체험',
  },
  anvi: {
    Detail: AnviDetail,
    tech: ['Jetpack Compose', 'CameraX'],
    image: '/assets/anvi/exam.webp',
    width: 1036,
    height: 546,
    toolbar: 'ANVI / WEB + APP',
    action: '시험 생성과 응시 준비 둘러보기',
    shortcut: '중복 저장 방지 과정',
  },
} satisfies Record<ProjectId, DetailConfig>

function ProjectCover({ id, still }: { id: ProjectId; still: boolean }) {
  const view = projectDetailConfig[id]
  const target = id + '-tour'
  const story = id + '-case'
  function scrollToSection(target: string) {
    const tour = document.getElementById(target)
    tour?.focus({ preventScroll: true })
    tour?.scrollIntoView({ behavior: still ? 'instant' : 'smooth', block: 'start' })
  }

  return (
    <div className="cover-panel">
      <button
        className="project-cover"
        aria-controls={target}
        onClick={() => scrollToSection(target)}
      >
        <span className="cover-window">
          <span className="cover-toolbar" aria-hidden="true">
            <i />
            {view.toolbar}
          </span>
          <img src={view.image} width={view.width} height={view.height} alt="" />
          {id === 'anvi' && (
            <img
              className="anvi-cover-phone"
              src="/assets/anvi/device.webp"
              width="296"
              height="640"
              alt=""
            />
          )}
        </span>
        <span className="cover-jump">
          {view.action} <ArrowDownRight size={17} />
        </span>
      </button>
      <button className="case-jump" aria-controls={story} onClick={() => scrollToSection(story)}>
        {view.shortcut} <ArrowDownRight size={17} />
      </button>
    </div>
  )
}

function handleVideoPlay(event: React.SyntheticEvent<HTMLDivElement>) {
  if (!(event.target instanceof HTMLVideoElement)) return
  for (const video of event.currentTarget.querySelectorAll('video')) {
    if (video !== event.target && !video.paused) video.pause()
  }
  focusPlayingVideo(event)
}

// Chromium's native play button can keep Escape inside its shadow tree.
// Move focus back to the video itself without scrolling or replacing its controls.
function focusPlayingVideo(event: React.SyntheticEvent) {
  const video = event.target
  if (
    video instanceof HTMLVideoElement &&
    document.activeElement === video &&
    !document.fullscreenElement
  ) {
    video.focus({ preventScroll: true })
  }
}

type ProjectDetailPageProps = {
  project: Project
  onClose: () => void
  onList: () => void
  still: boolean
}

export function ProjectDetailPage({ project, onClose, onList, still }: ProjectDetailPageProps) {
  const dialogRef = useRef<HTMLDivElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const previousBodyOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    const handleKeyDown = (event: KeyboardEvent) => {
      if (dialogRef.current?.querySelector('dialog[open]')) return
      if (event.key === 'Escape') {
        if (event.repeat || document.fullscreenElement || event.defaultPrevented) return
        event.preventDefault()
        onClose()
        return
      }

      if (event.key !== 'Tab') return

      const dialog = dialogRef.current
      if (!dialog) return

      const focusableElements = Array.from(
        dialog.querySelectorAll<HTMLElement>(
          'a[href], summary, video[controls], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      )
      const firstFocusableElement = focusableElements[0]
      const lastFocusableElement = focusableElements[focusableElements.length - 1]

      if (!firstFocusableElement || !lastFocusableElement) {
        event.preventDefault()
        return
      }

      const activeElement = document.activeElement
      if (
        event.shiftKey &&
        (activeElement === firstFocusableElement || !dialog.contains(activeElement))
      ) {
        event.preventDefault()
        lastFocusableElement.focus()
      } else if (
        !event.shiftKey &&
        (activeElement === lastFocusableElement || !dialog.contains(activeElement))
      ) {
        event.preventDefault()
        firstFocusableElement.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown, true)

    return () => {
      document.removeEventListener('keydown', handleKeyDown, true)
      document.body.style.overflow = previousBodyOverflow
    }
  }, [onClose])

  const id = project.id
  const { Detail, tech } = projectDetailConfig[id]
  return (
    <div
      ref={dialogRef}
      className="project-detail scene-hybrid"
      onPlayCapture={handleVideoPlay}
      onPauseCapture={focusPlayingVideo}
      data-motion={!still ? 'on' : undefined}
      role="dialog"
      aria-modal="true"
      aria-label={project.title + ' 프로젝트 상세'}
    >
      <div className="paper" aria-hidden="true" />
      <main className={'project-page blueprint-page ' + project.id}>
        <div className="project-bar">
          <strong>
            <PanelsTopLeft size={18} />
            {project.role}
          </strong>
          <button ref={closeButtonRef} onClick={onClose} aria-label="프로젝트 상세 닫기">
            <X />
          </button>
        </div>
        <header>
          <h1>
            <b>
              {project.title}
              <i aria-hidden="true">.</i>
            </b>
            <span>{project.subtitle}</span>
          </h1>
          <ProjectCover id={id} still={still} />
          <ProjectHeading title="프로젝트 개요" />
          <p>{project.intro}</p>
          <p className="project-work">{project.work}</p>
          <div className="project-meta">
            <span>
              <CalendarDays size={16} />
              {project.period}
            </span>
            <span>
              <Users size={16} />
              {project.team}
            </span>
            {project.award && (
              <strong>
                <Trophy size={16} />
                {project.award}
              </strong>
            )}
          </div>
        </header>
        <ProjectStack project={project} additional={tech} />
        <ProjectHeading title="주요 구현" />
        <Detail />
        <footer>
          <button className="project-return" onClick={onList}>
            <ArrowLeft size={16} />
            프로젝트 목록으로
          </button>
        </footer>
      </main>
    </div>
  )
}
