import { motion, useReducedMotion } from 'framer-motion'
import { useEffect, useState } from 'react'

const focusWords = ['직관적인 UI를', '세심한 인터랙션을', '사용자 경험을']

export function Hero() {
  const [wordIndex, setWordIndex] = useState(0)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    if (reduceMotion) return
    const timer = window.setInterval(() => setWordIndex(index => (index + 1) % focusWords.length), 3000)
    return () => window.clearInterval(timer)
  }, [reduceMotion])

  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-layout">
        <div className="hero-copy">
          <div className="hero-greeting">
            <span>안녕하세요. 저는 </span>
            <span className="hero-word-wrap">
              <motion.span key={wordIndex} className="hero-word"
                initial={reduceMotion ? false : { clipPath: 'inset(0 100% 0 0)' }}
                animate={{ clipPath: 'inset(0 0% 0 0)' }} transition={{ duration: 0.5 }}>
                {focusWords[wordIndex]}
              </motion.span>
            </span>
            <span>고민하는 프론트엔드 개발자</span>
          </div>
          <div className="hero-name">
            <h1 id="hero-title">박재서입니다.</h1>
            <strong>PARK JAESEO</strong>
          </div>
          <p className="hero-description">
            영상 편집기, 근무 관리 서비스, 온라인 시험 감독 화면을 만들었습니다.<br />
            사용자가 현재 단계와 다음 행동을 한눈에 알 수 있도록 화면을 설계합니다.
          </p>
        </div>
        <div className="hero-visual" data-testid="hero-visual" data-layout="centered-overlap" aria-hidden="true" />
      </div>
      <motion.a className="scroll-indicator" href="#projects" animate={reduceMotion ? {} : { y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}>
        <span>프로젝트 보기</span><span aria-hidden="true">↓</span>
      </motion.a>
    </section>
  )
}
