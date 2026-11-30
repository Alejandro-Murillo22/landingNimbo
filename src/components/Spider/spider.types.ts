import type { locales } from '../../config/locales'

export interface Point { x: number; y: number }
export interface Rect extends Point { width: number; height: number }
export type SpiderState = 'idle' | 'walking' | 'turning' | 'inspecting' | 'collecting'
export type SpiderRegion = Pick<(typeof locales)[number], 'code' | 'culture'>
export type RandomSource = () => number

export interface SpiderEnvironment {
  width: number
  height: number
  viewport: Rect
  zones: Rect[]
  protectedAreas: Rect[]
}

export interface LegDefinition {
  side: -1 | 1
  row: number
  group: number
  hip: Point
  rest: Point
  delay: number
}

export interface SpiderLeg {
  definition: LegDefinition
  foot: Point
  from: Point
  to: Point
  progress: number
  duration: number
  lift: number
}

export interface InterestPoint {
  id: string
  label: string
  position: Point
  availableAt: number
}

export interface SpiderModel {
  position: Point
  angle: number
  speed: number
  cruiseSpeed: number
  state: SpiderState
  stateTime: number
  wait: number
  time: number
  target: Point | null
  interestId: string | null
  points: InterestPoint[]
  legs: SpiderLeg[]
  gaitDistance: number
  gaitGroup: number
  inspection: number
  collection: number
}
