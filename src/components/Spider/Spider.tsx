import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { useTranslation } from 'react-i18next'
import { useRegion } from '../../i18n/useRegion'
import { getLocaleStorage } from '../../i18n/region'
import { spiderConfig, spiderMessages } from './spider.config'
import { mountSpider, type SpiderController } from './spider.runtime'
import './Spider.css'

export function readSpiderMotion(storage: Pick<Storage, 'getItem'> | null) {
  try { return storage?.getItem(spiderConfig.storageKey) !== 'off' } catch { return true }
}

export function Spider() {
  const { t } = useTranslation()
  const { region } = useRegion()
  const initialRegion = useRef(region)
  const canvas = useRef<HTMLCanvasElement>(null)
  const controller = useRef<SpiderController | null>(null)
  const [enabled, setEnabled] = useState(() => readSpiderMotion(getLocaleStorage()))
  const [reduced, setReduced] = useState(() => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const moving = enabled && !reduced

  useEffect(() => {
    if (!canvas.current) return
    const runtime = mountSpider(canvas.current, initialRegion.current)
    controller.current = runtime
    return () => { runtime.destroy(); controller.current = null }
    // The runtime is mounted once; subsequent region updates preserve its model.
  }, [])

  useEffect(() => { controller.current?.setRegion(region) }, [region])
  useEffect(() => { controller.current?.setEnabled(moving) }, [moving])
  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReduced(query.matches)
    query.addEventListener('change', update)
    update()
    return () => query.removeEventListener('change', update)
  }, [])

  function toggleMotion() {
    const next = !enabled
    setEnabled(next)
    try { getLocaleStorage()?.setItem(spiderConfig.storageKey, next ? 'on' : 'off') } catch { /* Keep the control usable without storage. */ }
  }

  const portalTarget = typeof document !== 'undefined' ? document.body : null
  return (
    <>
      {portalTarget ? createPortal(
        <canvas ref={canvas} className="nimbo-spider" aria-hidden="true" hidden={!moving} />,
        portalTarget,
      ) : null}
      <button className="spider-motion" type="button" aria-pressed={moving} disabled={reduced}
        aria-label={reduced ? `${t(spiderMessages.motion)}. ${t(spiderMessages.reduced)}` : t(spiderMessages.motion)}
        title={t(reduced ? spiderMessages.reduced : moving ? spiderMessages.pause : spiderMessages.resume)}
        onClick={toggleMotion}>
        {t(spiderMessages.motion)}
      </button>
    </>
  )
}
