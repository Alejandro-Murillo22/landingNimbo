import { useId, useState, type CSSProperties } from 'react'
import { useTranslation } from 'react-i18next'
import { tools, toolsMessages, TOOLS_SECTION_ID } from './tools.config'
import { toolTabId, featureButtonId } from './selectorKeyboard'
import { ToolSelector } from './ToolSelector'
import { FeatureSelector } from './FeatureSelector'
import { DemoStage } from './DemoStage'
import { DemoIndicators } from './DemoIndicators'
import type { ToolSelection } from './tools.types'
import './ToolsExplorer.css'

const maxFeatures = Math.max(...tools.map((tool) => tool.demos.length))

export function ToolsExplorer() {
  const { t } = useTranslation()
  const baseId = useId()
  const panelId = `${baseId}-tool-panel`
  const demoPanelId = `${baseId}-demo-panel`
  const titleId = `${baseId}-title`
  const [selection, setSelection] = useState<ToolSelection>({ toolId: tools[0].id, demoId: tools[0].demos[0].id })
  const tool = tools.find((item) => item.id === selection.toolId) ?? tools[0]
  const demo = tool.demos.find((item) => item.id === selection.demoId) ?? tool.demos[0]

  function selectTool(id: string) {
    const next = tools.find((item) => item.id === id)
    if (next) setSelection({ toolId: next.id, demoId: next.demos[0].id })
  }

  function selectDemo(id: string) {
    if (tool.demos.some((item) => item.id === id)) setSelection({ toolId: tool.id, demoId: id })
  }

  const settings = { '--feature-count': maxFeatures, '--feature-grid-rows': Math.ceil(maxFeatures / 2) } as CSSProperties

  return (
    <section className="tools-explorer" id={TOOLS_SECTION_ID} aria-labelledby={titleId} style={settings}>
      <h2 className="tools-explorer__title" id={titleId} tabIndex={-1}>{t(toolsMessages.title)}</h2>
      <ToolSelector tools={tools} selectedId={tool.id} baseId={baseId} panelId={panelId} onSelect={selectTool} />
      <div className="tools-explorer__panel" id={panelId} role="tabpanel" aria-labelledby={toolTabId(baseId, tool.id)} data-tool-id={tool.id}>
        <div className="tools-explorer__sidebar">
          <div className="tools-explorer__intro">
            <h3 className="tools-explorer__tool-name">{t(tool.title)}</h3>
            <p className="tools-explorer__description">{t(tool.description)}</p>
          </div>
          <FeatureSelector demos={tool.demos} selectedId={demo.id} toolId={tool.id} baseId={baseId} panelId={demoPanelId} onSelect={selectDemo} />
        </div>
        <div className="tools-explorer__demonstration" id={demoPanelId} role="region" aria-labelledby={featureButtonId(baseId, tool.id, demo.id)}>
          <DemoStage demoKey={`${tool.id}:${demo.id}`} demo={demo} />
          <DemoIndicators demos={tool.demos} selectedId={demo.id} panelId={demoPanelId} onSelect={selectDemo} />
          <div className="demo-context" aria-live="polite" aria-atomic="true">
            <h4>{t(demo.title)}</h4>
            <p>{t(demo.description)}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
