import { AmbientBackground } from './components/AmbientBackground'
import { Header } from './components/Header/Header'
import { Hero } from './components/Hero/Hero'
import { DownloadMenuProvider } from './components/DownloadMenu/DownloadMenu'
import { SystemGallery } from './components/SystemGallery/SystemGallery'
import { ToolsExplorer } from './components/ToolsExplorer/ToolsExplorer'
import { TOOLS_SECTION_ID } from './components/ToolsExplorer/tools.config'
import { Footer } from './components/Footer/Footer'
import { IntegratedTools } from './components/IntegratedTools/IntegratedTools'
import { SecurityFeatures } from './components/SecurityFeatures/SecurityFeatures'

export default function App() {
  function exploreTools() {
    const section = document.getElementById(TOOLS_SECTION_ID)
    if (!section) return
    section.querySelector<HTMLElement>('h2')?.focus({ preventScroll: true })
    section.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
      block: 'start',
    })
  }

  return (
    <DownloadMenuProvider>
      <div className="app-shell">
        <Header />
        <main className="ambient-frame">
          <AmbientBackground />
          <Hero onExplore={exploreTools} />
          <SystemGallery />
          <ToolsExplorer />
          <IntegratedTools />
          <SecurityFeatures />
        </main>
        <Footer />
      </div>
    </DownloadMenuProvider>
  )
}
