import { useTranslation } from 'react-i18next'
import { DemoPlayer } from './DemoPlayer'
import { useDemoTransition } from './useDemoTransition'
import type { ToolDemo } from './tools.types'

export function DemoStage({ demoKey, demo }: { demoKey: string; demo: ToolDemo }) {
  const { t } = useTranslation()
  const { displayed, phase } = useDemoTransition(demoKey, demo)
  const media = displayed.demo.media
  const showWindowFrame = Boolean(media?.showWindowFrame && (media.mp4 || media.webm))

  return (
    <div className="demo-stage" data-phase={phase} data-demo-key={demoKey} aria-busy={phase !== 'idle'}>
      <div className="demo-stage__windows">
        <div className="demo-stage__layer demo-stage__layer--back" aria-hidden="true" />
        <div className="demo-stage__layer demo-stage__layer--middle" aria-hidden="true" />
        <div className="demo-stage__window" data-chrome={showWindowFrame} aria-hidden={phase === 'out' || undefined} inert={phase === 'out'}>
          <div className="demo-stage__canvas">
            {showWindowFrame && <div className="demo-stage__chrome" aria-hidden="true">{t(displayed.demo.label)}</div>}
            <DemoPlayer key={displayed.key} title={displayed.demo.label} media={displayed.demo.media}
              active={displayed.key === demoKey && phase !== 'out'} />
          </div>
        </div>
      </div>
    </div>
  )
}
