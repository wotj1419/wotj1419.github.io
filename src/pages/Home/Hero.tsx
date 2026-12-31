import { ArrowDownRight, ArrowUpRight, Pause, Play } from 'lucide-react'
import { useEffect, useState } from 'react'
import { profile } from '../../data/portfolio'
import { useSectionSnap } from '../../hooks/scroll/useSectionSnap'

const focusWords = ['사용자의 다음 행동을', '입력 오류를 알릴 시점을', '화면이 바뀌는 순간을']

type HeroProps = { isMotionPaused: boolean; introSkipped: boolean; onToggle: () => void }

export function Hero({ isMotionPaused, introSkipped, onToggle }: HeroProps) {
  const [focusWordIndex, setFocusWordIndex] = useState(0)
  useSectionSnap(isMotionPaused)

  useEffect(() => {
    if (isMotionPaused) return
    const timer = window.setInterval(
      () => setFocusWordIndex((index) => (index + 1) % focusWords.length),
      3000,
    )
    return () => window.clearInterval(timer)
  }, [isMotionPaused])

  const toggleLabel = isMotionPaused ? '모션 켜기' : '모션 끄기'
  return (
    <section
      className={'intro home-intro' + (introSkipped ? ' skip' : '')}
      aria-labelledby="hero-title"
    >
      <div className="intro-inner">
        <div className="copy">
          <div className="eyebrow">
            <i />
            Frontend Developer
          </div>
          <div className="greeting">
            안녕하세요. 저는 <strong key={focusWordIndex}>{focusWords[focusWordIndex]}</strong>
            <br />
            고민하는 프론트엔드 개발자
          </div>
          <h1 id="hero-title" aria-label="박재서입니다.">
            <span>박</span>
            <span>재</span>
            <span>서</span>
            <span className="suffix">입니다</span>
            <b>.</b>
          </h1>
          <div className="english">PARK JAESEO</div>
          <p>
            영상 편집기, 근무 관리 서비스, 온라인 시험 감독 화면을 만들었습니다.
            <br />
            사용자가 현재 단계와 다음 행동을 한눈에 알 수 있도록 화면을 설계합니다.
          </p>
          <div className="links">
            <a className="primary" href="#projects">
              프로젝트 보기 <ArrowDownRight size={18} />
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer">
              GitHub <ArrowUpRight size={17} />
            </a>
            <button
              className="toggle-motion"
              onClick={onToggle}
              title={toggleLabel}
              aria-label={toggleLabel}
            >
              {isMotionPaused ? <Play size={16} /> : <Pause size={16} />}
            </button>
          </div>
        </div>
        <div className="art" aria-hidden="true">
          <canvas />
        </div>
      </div>
    </section>
  )
}
