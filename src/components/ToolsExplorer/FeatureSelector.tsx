import { useTranslation } from 'react-i18next'
import { toolsMessages } from './tools.config'
import { featureButtonId, navigateSelector } from './selectorKeyboard'
import type { ToolDemo } from './tools.types'

export function FeatureSelector({ demos, selectedId, toolId, baseId, panelId, onSelect }: {
  demos: readonly ToolDemo[]
  selectedId: string
  toolId: string
  baseId: string
  panelId: string
  onSelect: (id: string) => void
}) {
  const { t } = useTranslation()
  return (
    <div className="feature-selector" role="group" aria-label={t(toolsMessages.featureSelector)}>
      {demos.map((demo) => (
        <button key={demo.id} type="button" className="feature-selector__button"
          id={featureButtonId(baseId, toolId, demo.id)} data-selection-id={demo.id}
          aria-pressed={selectedId === demo.id} aria-controls={panelId}
          onClick={() => onSelect(demo.id)}
          onKeyDown={(event) => navigateSelector(event, demos.map((item) => item.id), demo.id, onSelect, true)}>
          {t(demo.label)}
        </button>
      ))}
    </div>
  )
}
