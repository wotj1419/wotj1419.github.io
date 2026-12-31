import { Maximize2, X, ZoomIn, ZoomOut } from 'lucide-react'
import { useLayoutEffect, useRef, useState } from 'react'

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
