import { useLayoutEffect, useRef, type CSSProperties } from 'react'
import {
  ambientSettings,
  createGradient,
  createGrainMask,
  createGrainTexture,
} from './ambient.config'
import './AmbientBackground.css'

// Build the static image descriptions once, outside React's render cycle.
const gradientImage = createGradient()
const grainImage = createGrainTexture()
const grainMaskImage = createGrainMask()

export function AmbientBackground({ clipTo }: { clipTo?: string }) {
  const background = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const element = background.current
    const frame = clipTo ? element?.parentElement?.querySelector<HTMLElement>(clipTo) : null
    if (!element || !frame) return

    function updateClip() {
      if (!element || !frame) return
      const surface = element.getBoundingClientRect()
      const bounds = frame.getBoundingClientRect()
      const insets = [bounds.top - surface.top, surface.right - bounds.right,
        surface.bottom - bounds.bottom, bounds.left - surface.left]
      // Clip the existing document-sized surface without resizing its gradients
      // or shifting the grain, so only the exterior changes appearance.
      element.style.clipPath = `inset(${insets.map((value) => `${Math.max(0, value)}px`).join(' ')} round var(--frame-radius))`
    }

    updateClip()
    const observer = new ResizeObserver(updateClip)
    observer.observe(element)
    observer.observe(frame)
    return () => { observer.disconnect(); element.style.removeProperty('clip-path') }
  }, [clipTo])

  const settings = {
    '--ambient-grain-size': `${ambientSettings.grain.tileSize}px`,
  } as CSSProperties

  return (
    <div
      ref={background}
      className="ambient-background pointer-events-none absolute inset-0 isolate overflow-hidden select-none"
      style={settings}
      aria-hidden="true"
    >
      <div
        className="ambient-background__colors"
        style={{ backgroundImage: gradientImage }}
      />
      <div
        className="ambient-background__grain"
        style={{ backgroundImage: grainImage, maskImage: grainMaskImage }}
      />
    </div>
  )
}
