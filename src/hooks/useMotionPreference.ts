import { useLayoutEffect, useState } from 'react'

const motionKey = 'portfolio-motion'

function getInitialMotionPreference() {
  const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
  try {
    return reduced || localStorage.getItem(motionKey) === 'paused'
  } catch {
    return reduced
  }
}

export function useMotionPreference() {
  const [isMotionPaused, setMotionPaused] = useState(getInitialMotionPreference)
  const [introSkipped, setIntroSkipped] = useState(() =>
    Boolean(location.hash && location.hash !== '#home'),
  )
  useLayoutEffect(() => {
    const preference = window.matchMedia?.('(prefers-reduced-motion: reduce)')
    const changeMotion = () => {
      setIntroSkipped(true)
      setMotionPaused(getInitialMotionPreference())
    }
    preference?.addEventListener('change', changeMotion)
    return () => preference?.removeEventListener('change', changeMotion)
  }, [])
  function toggleMotion() {
    setIntroSkipped(true)
    setMotionPaused(!isMotionPaused)
    try {
      if (isMotionPaused) localStorage.removeItem(motionKey)
      else localStorage.setItem(motionKey, 'paused')
    } catch {
      // The toggle still works when browser storage is unavailable.
    }
  }
  return { isMotionPaused, introSkipped, toggleMotion, skipIntro: () => setIntroSkipped(true) }
}
