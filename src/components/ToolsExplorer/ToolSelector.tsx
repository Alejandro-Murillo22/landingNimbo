import { useTranslation } from 'react-i18next'
import { toolsMessages } from './tools.config'
import { navigateSelector, toolTabId } from './selectorKeyboard'
import type { Tool } from './tools.types'

export function ToolSelector({ tools, selectedId, baseId, panelId, onSelect }: {
  tools: readonly Tool[]
  selectedId: string
  baseId: string
  panelId: string
  onSelect: (id: string) => void
}) {
  const { t } = useTranslation()
  return (
    <div className="tool-selector" role="tablist" aria-label={t(toolsMessages.toolSelector)}>
      {tools.map((tool) => (
        <button key={tool.id} type="button" role="tab" className="tool-selector__tab"
          id={toolTabId(baseId, tool.id)} data-selection-id={tool.id}
          aria-selected={selectedId === tool.id} aria-controls={panelId}
          tabIndex={selectedId === tool.id ? 0 : -1}
          onClick={() => onSelect(tool.id)}
          onKeyDown={(event) => navigateSelector(event, tools.map((item) => item.id), tool.id, onSelect)}>
          {t(tool.label)}
        </button>
      ))}
    </div>
  )
}
