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
  { id: 'desktop', title: 'Escritorio', alt: 'Escritorio de Nimbo', aspectRatio: 16 / 9 },
  { id: 'terminal', title: 'Terminal', alt: 'Terminal de Nimbo', aspectRatio: 16 / 9 },
  { id: 'browser', title: 'Navegador', alt: 'Navegador en Nimbo', aspectRatio: 16 / 9 },
  { id: 'file-manager', title: 'Gestor de archivos', alt: 'Gestor de archivos de Nimbo', aspectRatio: 16 / 9 },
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
} as const
