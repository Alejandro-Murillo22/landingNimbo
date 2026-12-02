import { useId, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { tools, toolsMessages, TOOLS_SECTION_ID } from './tools.config'
import { toolTabId } from './selectorKeyboard'
import { ToolSelector } from './ToolSelector'
import { DemoPlayer } from './DemoPlayer'
import './ToolsExplorer.css'

export function ToolsExplorer() {
  const { t } = useTranslation()
  const baseId = useId()
  const panelId = `${baseId}-tool-panel`
  const titleId = `${baseId}-title`
  const [selectedId, setSelectedId] = useState(tools[0].id)
  const tool = tools.find((item) => item.id === selectedId) ?? tools[0]
  return (
    <section className="tools-explorer" id={TOOLS_SECTION_ID} tabIndex={-1} aria-labelledby={titleId}>
      <h2 className="tools-explorer__title" id={titleId} tabIndex={-1}>{t(toolsMessages.title)}</h2>
      <ToolSelector tools={tools} selectedId={tool.id} baseId={baseId} panelId={panelId} onSelect={setSelectedId} />
      <div className="tools-explorer__panel" id={panelId} role="tabpanel" aria-labelledby={toolTabId(baseId, tool.id)} data-tool-id={tool.id}>
        <div className="tools-explorer__intro">
          <h3 className="tools-explorer__tool-name">{t(tool.title)}</h3>
          <p className="tools-explorer__description">
            <span>{t(tool.description)}</span>
            <span className="tools-explorer__sizing" aria-hidden="true">{tools.map((item) => <span key={item.id}>{t(item.description)}</span>)}</span>
          </p>
        </div>
        {tools.map((item) => <DemoPlayer key={item.id} title={item.title} media={item.media} active={tool.id === item.id} />)}
      </div>
    </section>
  )
}
