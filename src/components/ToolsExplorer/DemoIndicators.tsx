import { useTranslation } from 'react-i18next'
import { toolsMessages } from './tools.config'
import type { ToolDemo } from './tools.types'

export function DemoIndicators({ demos, selectedId, panelId, onSelect }: {
  demos: readonly ToolDemo[]
  selectedId: string
  panelId: string
  onSelect: (id: string) => void
}) {
  const { t } = useTranslation()
  return (
    <div className="demo-indicators" role="group" aria-label={t(toolsMessages.demoSelector)}>
      {demos.map((demo) => (
        <button key={demo.id} type="button" className="demo-indicators__button" data-demo-id={demo.id}
          aria-label={t(toolsMessages.selectDemo, { title: t(demo.label) })} aria-pressed={selectedId === demo.id}
          aria-controls={panelId} onClick={() => onSelect(demo.id)} />
      ))}
    </div>
  )
}
