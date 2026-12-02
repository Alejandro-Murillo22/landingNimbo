const repositoryUrl = 'https://github.com/teamlocknet/nimbo'

export const sectionIds = { home: 'inicio', gallery: 'conoce-nimbo', tools: 'herramientas', security: 'seguridad' } as const
export const sectionLinks = [
  { id: sectionIds.gallery, label: 'Conoce Nimbo' },
  { id: sectionIds.tools, label: 'Herramientas' },
  { id: sectionIds.security, label: 'Seguridad' },
] as const

export const navigationUrls = {
  home: `#${sectionIds.home}`,
  // Use the official repository until a documentation URL is confirmed.
  documentation: repositoryUrl,
  github: repositoryUrl,
  download: `${repositoryUrl}/releases`,
} as const

// Stable keys keep the copy together for future internationalization.
export const headerMessages = {
  brand: 'nimbo.',
  homeLabel: 'Nimbo, inicio',
  navigationLabel: 'Navegación principal',
  documentation: 'Documentación',
  github: 'GitHub',
  download: 'Descargar',
  mobileMenu: 'Menú',
  openMenuLabel: 'Abrir menú de navegación',
  closeMenuLabel: 'Cerrar menú de navegación',
} as const
