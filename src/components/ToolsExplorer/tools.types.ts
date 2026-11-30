export interface DemoAnnotation {
  id: string
  startTime: number
  endTime: number
  title: string
  description: string
  position?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right'
}

export interface DemoMedia {
  mp4?: string
  webm?: string
  poster?: string
  aspectRatio?: number
  showWindowFrame?: boolean
  /** Verified half-open interval [startFrame, endFrame) in the final edited file. */
  segment?: { startFrame: number; endFrame: number; fps: number }
}

export interface ToolDemo {
  id: string
  label: string
  title: string
  description: string
  media?: DemoMedia
  annotations?: readonly DemoAnnotation[]
}

export interface Tool {
  id: string
  label: string
  title: string
  description: string
  demos: readonly [ToolDemo, ...ToolDemo[]]
}

export interface ToolSelection {
  toolId: string
  demoId: string
}
