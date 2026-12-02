import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { useTranslation } from 'react-i18next'
import { toolsMessages } from './tools.config'
import type { ToolMedia } from './tools.types'

interface DemoPlayerProps { title: string; media?: ToolMedia; active: boolean }
const timestamp = (time: number) => `${Math.floor(time / 60)}:${String(Math.floor(time % 60)).padStart(2, '0')}`

export function DemoPlayer({ title, media, active }: DemoPlayerProps) {
  const { t } = useTranslation()
  const video = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)
  const [duration, setDuration] = useState(0)
  const [position, setPosition] = useState(0)
  const [failed, setFailed] = useState(false)
  useEffect(() => { if (!active) video.current?.pause() }, [active])
  useEffect(() => {
    const element = video.current
    // Keep source/time intact during StrictMode replay and language changes.
    return () => { element?.pause() }
  }, [media?.mp4])
  async function toggle() {
    const element = video.current
    if (!element || !active || failed || !duration) return
    if (!element.paused) element.pause()
    else { try { await element.play() } catch { setPlaying(false) } }
  }
  function seek(value: number) {
    if (!video.current || !duration) return
    const next = Math.max(0, Math.min(duration, value))
    video.current.currentTime = next
    setPosition(next)
  }
  function keyboard(event: KeyboardEvent<HTMLVideoElement>) {
    if (event.altKey || event.ctrlKey || event.metaKey) return
    if (event.key === ' ' || event.key.toLowerCase() === 'k') { event.preventDefault(); void toggle() }
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault(); seek((video.current?.currentTime ?? 0) + (event.key === 'ArrowLeft' ? -5 : 5))
    }
  }
  return (
    <div className="demo-player" hidden={!active} data-media-state={!media ? 'pending' : failed ? 'error' : duration ? 'ready' : 'loading'}>
      <div className="demo-player__screen" style={{ aspectRatio: media?.aspectRatio ?? 16 / 9 }}>
        {media && !failed ? <video ref={video} className="demo-player__video" src={media.mp4} poster={media.poster}
          aria-label={t(toolsMessages.playerLabel, { title: t(title) })} tabIndex={active ? 0 : -1}
          muted playsInline preload={active ? 'metadata' : 'none'} onClick={() => void toggle()} onKeyDown={keyboard}
          onLoadedMetadata={(event) => { const value = event.currentTarget.duration; if (Number.isFinite(value)) setDuration(value) }}
          onDurationChange={(event) => { const value = event.currentTarget.duration; if (Number.isFinite(value)) setDuration(value) }}
          onTimeUpdate={(event) => setPosition(event.currentTarget.currentTime)}
          onPlay={(event) => { if (!active) event.currentTarget.pause(); else setPlaying(true) }}
          onPause={() => setPlaying(false)} onEnded={() => setPlaying(false)} onError={() => { setFailed(true); setPlaying(false) }}
        /> : <p className="demo-player__pending" role="status">{t(failed ? toolsMessages.unavailable : toolsMessages.pending)}</p>}
      </div>
      {media && !failed && <div className="demo-player__controls">
        <button type="button" className="demo-player__toggle" onClick={() => void toggle()} disabled={!duration}
          aria-label={t(playing ? toolsMessages.pause : toolsMessages.play)} aria-pressed={playing}>
          <svg width="18" height="18" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
            {playing ? <path d="M5 3h3v14H5zm7 0h3v14h-3z" /> : <path d="m6 3 11 7-11 7z" />}
          </svg>
        </button>
        <input className="demo-player__progress" type="range" min={0} max={duration || 1} step="0.1" value={Math.min(position, duration)}
          disabled={!duration} aria-label={t(toolsMessages.progress)} aria-valuetext={`${timestamp(position)} / ${timestamp(duration)}`}
          onChange={(event) => seek(Number(event.currentTarget.value))} />
      </div>}
    </div>
  )
}
