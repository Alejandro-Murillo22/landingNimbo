import { headerMessages, navigationUrls } from '../../config/navigation'

export const footerMessages = {
  brand: headerMessages.brand,
  credit: 'Desarrollado por LockNet.',
  navigation: 'Enlaces del proyecto',
  languages: 'Idioma',
  copyright: '© 2026 LockNet.',
  system: 'GNU/Linux · Debian 12.',
} as const

export const footerLinks = [
  { id: 'documentation', label: headerMessages.documentation, href: navigationUrls.documentation },
  { id: 'github', label: headerMessages.github, href: navigationUrls.github },
  { id: 'releases', label: 'Releases', href: navigationUrls.download },
] as const
