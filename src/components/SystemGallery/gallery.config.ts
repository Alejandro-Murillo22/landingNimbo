import { screenshots } from '../../config/screenshots'

export interface GalleryItem {
  id: string
  title: string
  src?: string
  alt: string
  width?: number
  height?: number
  aspectRatio?: number
}

// Add a local src only when the actual Nimbo capture is available.
export const galleryItems: readonly GalleryItem[] = [
  { id: 'desktop', title: 'Escritorio', alt: 'Escritorio de Nimbo', ...screenshots.desktop },
  { id: 'terminal', title: 'Terminal', alt: 'Terminal de Nimbo', ...screenshots.evidence },
  { id: 'files', title: 'Archivos', alt: 'Gestor de archivos de Nimbo con un caso de auditoría', ...screenshots.files },
  { id: 'evidence-folder', title: 'Evidencias', alt: 'Carpeta de evidencias de un caso en el gestor de archivos', ...screenshots.caseEvidence },
  { id: 'browser', title: 'Navegador', alt: 'Navegador en Nimbo', ...screenshots.tor },
]

export const galleryMessages = {
  title: 'Conoce Nimbo.',
  pending: 'Captura pendiente',
  previous: 'Captura anterior',
  next: 'Captura siguiente',
  viewport: 'Capturas de Nimbo. Usa las flechas izquierda y derecha para navegar.',
  carousel: 'carrusel',
  slide: 'captura',
  select: 'Mostrar {{title}}',
  position: '{{title}}, {{position}} de {{total}}',
  pause: 'Pausar carrusel',
  play: 'Reanudar carrusel',
} as const
