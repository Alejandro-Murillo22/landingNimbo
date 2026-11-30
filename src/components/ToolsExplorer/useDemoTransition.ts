import { useEffect, useRef, useState } from 'react'
import type { ToolDemo } from './tools.types'

export function useDemoTransition(demoKey: string, demo: ToolDemo) {
  const [displayed, setDisplayed] = useState({ key: demoKey, demo })
  const currentKey = useRef(demoKey)
  const [phase, setPhase] = useState<'idle' | 'out' | 'in-start' | 'in'>('idle')
  const [reducedMotion, setReducedMotion] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReducedMotion(query.matches)
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    if (currentKey.current === demoKey) {
      setPhase('idle')
      return
    }
    if (reducedMotion) {
      currentKey.current = demoKey
      setDisplayed({ key: demoKey, demo })
      setPhase('idle')
      return
    }
    let firstFrame = 0
    let secondFrame = 0
    let enterTimer = 0
    setPhase('out')
    const exitTimer = window.setTimeout(() => {
      currentKey.current = demoKey
      setDisplayed({ key: demoKey, demo })
      setPhase('in-start')
      firstFrame = requestAnimationFrame(() => {
        secondFrame = requestAnimationFrame(() => {
          setPhase('in')
          enterTimer = window.setTimeout(() => setPhase('idle'), 220)
        })
      })
    }, 200)
    return () => {
      window.clearTimeout(exitTimer)
      window.clearTimeout(enterTimer)
      cancelAnimationFrame(firstFrame)
      cancelAnimationFrame(secondFrame)
    }
  }, [demoKey, demo, reducedMotion])

  return { displayed, phase }
}
