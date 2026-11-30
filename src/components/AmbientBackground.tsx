import type { CSSProperties } from 'react'
import {
  ambientSettings,
  createGradient,
  createGrainTexture,
} from './ambient.config'
import './AmbientBackground.css'

// Build the static image descriptions once, outside React's render cycle.
const gradientImage = createGradient()
const grainImage = createGrainTexture()

export function AmbientBackground() {
  const settings = {
    '--ambient-grain-size': `${ambientSettings.grain.tileSize}px`,
  } as CSSProperties

  return (
    <div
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
        style={{ backgroundImage: grainImage }}
      />
    </div>
  )
}
