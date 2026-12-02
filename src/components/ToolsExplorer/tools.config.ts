import type { Tool } from './tools.types'
import { sectionIds } from '../../config/navigation'
export const TOOLS_SECTION_ID = sectionIds.tools
// Set media only after the complete recordings exist. Planned local paths:
// /media/tools/audit/full.mp4 and /media/tools/net/full.mp4.
export const tools: readonly [Tool, ...Tool[]] = [
  { id: 'audit', label: 'Audit', title: 'NIMBO-AUDIT', description: 'Gestiona, verifica y documenta evidencias digitales.' },
  { id: 'net', label: 'Net', title: 'NIMBO-NET', description: 'Establece comunicaciones privadas y cifradas entre equipos.' },
]
export const toolsMessages = {
  title: 'Herramientas propias del sistema.', toolSelector: 'Herramienta', pending: 'Grabación pendiente',
  play: 'Reproducir', pause: 'Pausar', progress: 'Progreso de la grabación', unavailable: 'No se pudo cargar la grabación.',
  playerLabel: 'Reproductor: {{title}}',
} as const
