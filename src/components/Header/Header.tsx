import { useEffect, useId, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { headerMessages, navigationUrls, sectionLinks } from '../../config/navigation'
import { DownloadMenu } from '../DownloadMenu/DownloadMenu'
import './Header.css'

const secondaryLinks = ['documentation', 'github'] as const

export function Header() {
  const { t } = useTranslation()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const navigationId = useId()
  const navigationRef = useRef<HTMLElement>(null)
  const toggleRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!isMenuOpen) return

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key !== 'Escape') return
      setIsMenuOpen(false)
      toggleRef.current?.focus()
    }

    function closeOnOutsidePress(event: PointerEvent) {
      if (event.target instanceof Node && !navigationRef.current?.contains(event.target)) {
        setIsMenuOpen(false)
      }
    }

    const desktop = window.matchMedia('(min-width: 64rem)')
    function closeOnDesktop(event: MediaQueryListEvent) {
      if (event.matches) setIsMenuOpen(false)
    }

    document.addEventListener('keydown', closeOnEscape)
    document.addEventListener('pointerdown', closeOnOutsidePress)
    desktop.addEventListener('change', closeOnDesktop)
    return () => {
      document.removeEventListener('keydown', closeOnEscape)
      document.removeEventListener('pointerdown', closeOnOutsidePress)
      desktop.removeEventListener('change', closeOnDesktop)
    }
  }, [isMenuOpen])

  return (
    <header className="site-header">
      <a
        className="site-header__brand"
        href={navigationUrls.home}
        aria-label={t(headerMessages.homeLabel)}
        onClick={() => setIsMenuOpen(false)}
      >
        {t(headerMessages.brand)}
      </a>

      <nav
        className="site-header__navigation"
        aria-label={t(headerMessages.navigationLabel)}
        ref={navigationRef}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setIsMenuOpen(false)
        }}
      >
        <button
          className="site-header__menu-toggle"
          type="button"
          ref={toggleRef}
          aria-controls={navigationId}
          aria-expanded={isMenuOpen}
          aria-label={t(isMenuOpen ? headerMessages.closeMenuLabel : headerMessages.openMenuLabel)}
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          {t(headerMessages.mobileMenu)}
        </button>

        <div
          className="site-header__secondary"
          id={navigationId}
          data-open={isMenuOpen}
        >
          {sectionLinks.map((link) => <a key={link.id} className="site-header__link" href={`#${link.id}`} onClick={() => setIsMenuOpen(false)}>{t(link.label)}</a>)}
          {secondaryLinks.map((key) => (
            <a className="site-header__link" key={key} href={navigationUrls[key]}>
              {key === 'github' && <span className="site-header__github-mark" aria-hidden="true" />}
              {t(headerMessages[key])}
            </a>
          ))}
        </div>

        <DownloadMenu className="site-header__download" label={t(headerMessages.download)} />
      </nav>
    </header>
  )
}
