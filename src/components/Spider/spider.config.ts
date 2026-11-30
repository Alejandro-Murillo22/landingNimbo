import type { LegDefinition } from './spider.types'

export const spiderConfig = {
  size: 60,
  spriteSize: 56,
  pixelSize: 1.5,
  speed: { min: 45, max: 75, acceleration: 100, turnRate: 2.6 },
  gait: { stride: 14, upperLength: 16, lowerLength: 18, lift: 2.2 },
  pause: { min: 0.55, max: 1.5, inspection: 1.1, collection: 0.45, respawn: 50 },
  approachDistance: 85,
  arrivalDistance: 5,
  maxDeltaTime: 1 / 30,
  geometryInterval: 1000,
  storageKey: 'nimbo.spider-motion.v1',
  palette: {
    outline: '#101012', shadow: '#111516', shell: '#34423B', mineral: '#35454B',
    warm: '#403739', light: '#D1CFC0',
  },
} as const

export const spiderMessages = {
  motion: 'Movimiento de la mascota',
  pause: 'Pausar mascota',
  resume: 'Activar mascota',
  reduced: 'Movimiento reducido activado',
} as const

export const interestLabels = ['ISO', 'SHA-256', 'OpenPGP', 'APT', 'InRelease', 'Packages', '.deb', 'WireGuard', 'Evidence'] as const

const rests = [{ x: 20, y: -18 }, { x: 24, y: -6 }, { x: 23, y: 8 }, { x: 18, y: 21 }]
export const legDefinitions: readonly LegDefinition[] = ([-1, 1] as const).flatMap((side) =>
  rests.map((rest, row) => ({
    side, row, group: (row + (side === 1 ? 1 : 0)) % 2,
    hip: { x: side * 4.5, y: -6 + row * 3.5 },
    rest: { x: side * rest.x, y: rest.y }, delay: [0, 0.025, 0.012, 0.038][row],
  })),
)

// Original pixel anatomy, facing upward. Each cell is one crisp sprite pixel.
// Abdomen (lower), narrow pedicel, cephalothorax and small anterior eyes/pedipalps.
export const bodyPixels = [
  '....o...o....',
  '....so.os....',
  '....oosoo....',
  '...osssmso...',
  '...olsslo....',
  '...ommmso....',
  '...osssso....',
  '....osso.....',
  '....osso.....',
  '...omssso....',
  '..omsssssso..',
  '.omssssssmso.',
  '.omsswsssmso.',
  '.omsswsssmso.',
  '.omsswsssmso.',
  '..omssssmso..',
  '..omssssso...',
  '...omssso....',
  '....oooo.....',
] as const
