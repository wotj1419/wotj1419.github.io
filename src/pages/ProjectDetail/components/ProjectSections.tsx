import { ArrowRight, ExternalLink, Maximize2, X, ZoomIn, ZoomOut } from 'lucide-react'
import { useLayoutEffect, useRef, useState } from 'react'
import { projectTechIconPaths } from '../../../data/assets'
import type { Project } from '../../../data/portfolio'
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

const techNames: Record<string, string> = {
  VueJS: 'Vue 3',
  ReactJS: 'React',
  TailwindCSS: 'Tailwind CSS',
}
const icons: Record<string, string> = projectTechIconPaths

export function ProjectStack({ project, additional }: { project: Project; additional: string[] }) {
  return (
    <div className="project-stack">
      <ProjectHeading title="기술 스택" />
      <ul aria-label="사용 기술">
        {[...project.tech, ...additional].map((tech) => (
          <li key={tech}>
            {icons[tech] && <img src={icons[tech]} alt={tech} width="18" height="18" />}
            <span aria-hidden={!!icons[tech]}>{techNames[tech] ?? tech}</span>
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

type ScreenshotProps = {
  src: string
  title: string
  alt?: string
  className?: string
  focusArea?: { centerX: number; y: number }
}

export function Screenshot({
  src,
  title,
  alt = title + ' 화면',
  className = '',
  focusArea,
}: ScreenshotProps) {
  const viewer = useRef<HTMLDialogElement>(null)
  const pan = useRef<HTMLDivElement>(null)
  const [open, setOpen] = useState(false)
  const [zoomed, setZoomed] = useState(false)
  const label = title + ' 크게 보기'

  useLayoutEffect(() => {
    if (open) viewer.current?.showModal()
  }, [open])

  function centerImage() {
    const frame = pan.current
    if (!frame || !zoomed || !focusArea) return
    frame.scrollLeft = (frame.scrollWidth * focusArea.centerX) / 100 - frame.clientWidth / 2
    frame.scrollTop = (frame.scrollHeight * focusArea.y) / 100 - frame.clientHeight / 2
  }

  useLayoutEffect(centerImage, [focusArea, zoomed])

  return (
    <>
      <button
        className={focusArea ? 'project-expand' : 'project-shot ' + className}
        aria-label={label}
        aria-haspopup="dialog"
        onClick={() => {
          setZoomed(Boolean(focusArea) && window.innerWidth <= 760)
          setOpen(true)
        }}
      >
        {!focusArea && <img src={src} alt={alt} loading="lazy" />}
        <span>
          <Maximize2 size={14} />
          크게 보기
        </span>
      </button>
      {open && (
        <dialog
          ref={viewer}
          className={'project-viewer ' + className}
          aria-label={label}
          onClose={() => setOpen(false)}
        >
          <div className="project-tools">
            <button onClick={() => setZoomed(!zoomed)}>
              {zoomed ? (
                <>
                  <ZoomOut size={17} />
                  화면에 맞추기
                </>
              ) : (
                <>
                  <ZoomIn size={17} />
                  확대하기
                </>
              )}
            </button>
            <button aria-label="확대 화면 닫기" onClick={() => viewer.current?.close()}>
              <X />
            </button>
          </div>
          <div className="project-pan" ref={pan} tabIndex={0} aria-label={title + ' 이미지 탐색'}>
            <img
              src={src}
              alt={title + ' 원본'}
              onLoad={centerImage}
              className={zoomed ? 'zoomed' : ''}
            />
          </div>
        </dialog>
      )}
    </>
  )
}
