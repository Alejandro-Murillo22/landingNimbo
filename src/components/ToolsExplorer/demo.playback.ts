import type { DemoMedia } from './tools.types'

// Browsers quantize currentTime; avoid re-seeking forever at fractional 60 FPS boundaries.
const clockTolerance = 0.002

export function playbackRange(media: DemoMedia, duration: number) {
  if (!Number.isFinite(duration) || duration <= 0) return null
  const segment = media.segment
  if (!segment) return { start: 0, end: duration, lastFrame: duration }
  if (!Number.isInteger(segment.startFrame) || !Number.isInteger(segment.endFrame) ||
      segment.startFrame < 0 || segment.endFrame <= segment.startFrame || segment.fps <= 0 || !Number.isFinite(segment.fps)) return null
  const start = segment.startFrame / segment.fps
  const end = segment.endFrame / segment.fps
  if (end > duration + 0.001 || start >= duration) return null
  return { start, end: Math.min(end, duration), lastFrame: (segment.endFrame - 1) / segment.fps }
}

/** Owns one selected HTMLVideoElement; no autoplay and no React updates per frame. */
export function createDemoPlayback(video: HTMLVideoElement, media: DemoMedia, onReady: () => void, onInvalid: () => void) {
  let active = false
  let disposed = false
  let range: ReturnType<typeof playbackRange> = null
  let frame: number | null = null
  let timer: ReturnType<typeof setTimeout> | null = null

  function cancelWatch() {
    if (frame !== null) video.cancelVideoFrameCallback?.(frame)
    if (timer !== null) clearTimeout(timer)
    frame = null
    timer = null
  }
  function stopAtEnd() {
    video.pause()
    cancelWatch()
    if (range && video.currentTime > range.lastFrame + clockTolerance) video.currentTime = range.lastFrame
  }
  function watchEnd() {
    cancelWatch()
    if (disposed || !active || video.paused || !range || !media.segment) return
    if (typeof video.requestVideoFrameCallback === 'function') {
      frame = video.requestVideoFrameCallback((_now, metadata) => {
        frame = null
        if (disposed || !range) return
        if (metadata.mediaTime >= range.lastFrame - clockTolerance) stopAtEnd()
        else watchEnd()
      })
    } else {
      timer = setTimeout(() => {
        timer = null
        if (range && video.currentTime >= range.lastFrame - 0.02) stopAtEnd()
        else watchEnd()
      }, Math.max(16, (range.lastFrame - video.currentTime) / Math.max(0.1, video.playbackRate) * 1000))
    }
  }
  function constrainTime() {
    if (!range || disposed) return
    if (video.currentTime < range.start - clockTolerance) video.currentTime = range.start
    else if (media.segment && video.currentTime > range.lastFrame + clockTolerance) stopAtEnd()
  }
  function loadedMetadata() {
    range = playbackRange(media, video.duration)
    if (!range) { video.pause(); onInvalid(); return }
    if (range.start > 0) video.currentTime = range.start
    else onReady()
  }
  function seeked() { constrainTime(); if (range && !disposed) onReady(); watchEnd() }
  function play() {
    if (!active || disposed || !range) { video.pause(); return }
    if (video.currentTime >= range.lastFrame - clockTolerance) video.currentTime = range.start
    constrainTime()
  }

  const listeners = {
    loadedmetadata: loadedMetadata, seeking: constrainTime, seeked, play, playing: watchEnd,
    timeupdate: constrainTime, pause: cancelWatch, ended: cancelWatch,
    waiting: cancelWatch, stalled: cancelWatch, ratechange: watchEnd,
  }
  for (const [event, listener] of Object.entries(listeners)) video.addEventListener(event, listener)
  if (video.readyState >= 1) loadedMetadata()

  return {
    setActive(value: boolean) {
      active = value
      if (!value) { video.pause(); cancelWatch(); if (range) video.currentTime = range.start }
    },
    restart() { video.pause(); if (range) video.currentTime = range.start },
    seekBy(seconds: number) {
      if (range) video.currentTime = Math.max(range.start, Math.min(range.lastFrame, video.currentTime + seconds))
    },
    destroy() {
      disposed = true
      cancelWatch()
      for (const [event, listener] of Object.entries(listeners)) video.removeEventListener(event, listener)
      video.pause()
      video.removeAttribute('src')
      for (const source of video.querySelectorAll('source')) source.removeAttribute('src')
      video.load() // Abort remaining range requests and release the inactive decoder.
    },
  }
}

export type DemoPlayback = ReturnType<typeof createDemoPlayback>
