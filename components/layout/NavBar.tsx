'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import gsap from 'gsap'
import ColorSwatchIcon from '@/components/ui/ColorSwatchIcon'
import { useLang } from '@/lib/i18n'
import { prefersReducedMotion } from '@/lib/motion'
import { BOOKING_URL } from '@/lib/links'
import { useBackdropTone, type Tone as Theme } from '@/lib/useBackdropTone'

function SunIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="4.5" />
      <line x1="12" y1="2" x2="12" y2="4.5" />
      <line x1="12" y1="19.5" x2="12" y2="22" />
      <line x1="4.22" y1="4.22" x2="5.93" y2="5.93" />
      <line x1="18.07" y1="18.07" x2="19.78" y2="19.78" />
      <line x1="2" y1="12" x2="4.5" y2="12" />
      <line x1="19.5" y1="12" x2="22" y2="12" />
      <line x1="4.22" y1="19.78" x2="5.93" y2="18.07" />
      <line x1="18.07" y1="5.93" x2="19.78" y2="4.22" />
    </svg>
  )
}

function MoonIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  )
}

function BurgerIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
      <line x1="2" y1="4" x2="14" y2="4" />
      <line x1="2" y1="8" x2="14" y2="8" />
      <line x1="2" y1="12" x2="14" y2="12" />
    </svg>
  )
}

function CloseIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
      <line x1="3" y1="3" x2="13" y2="13" />
      <line x1="13" y1="3" x2="3" y2="13" />
    </svg>
  )
}

const NAV_ITEMS = [
  { href: '/', key: 'home' },
  { href: '/projects', key: 'work' },
  { href: '/about', key: 'about' },
  { href: '/pricing', key: 'pricing' },
] as const

// The current language is underlined: on glass, colour alone isn't readable enough
const LANG_ON = 'text-text font-semibold underline decoration-accent decoration-2 underline-offset-4'
const LANG_OFF = 'text-muted font-normal hover:text-text'

function LangToggle() {
  const { lang, setLang } = useLang()
  return (
    <div className="flex items-center gap-1 text-sm" role="group" aria-label="Language / Langue">
      <button
        type="button"
        onClick={() => setLang('fr')}
        aria-pressed={lang === 'fr'}
        className={`px-1 transition-colors ${
          lang === 'fr' ? LANG_ON : LANG_OFF
        }`}
      >
        FR
      </button>
      <span className="text-muted/40" aria-hidden="true">|</span>
      <button
        type="button"
        onClick={() => setLang('en')}
        aria-pressed={lang === 'en'}
        className={`px-1 transition-colors ${
          lang === 'en' ? LANG_ON : LANG_OFF
        }`}
      >
        EN
      </button>
    </div>
  )
}

export default function NavBar() {
  const pathname = usePathname()
  const { t } = useLang()
  const [scrolled, setScrolled] = useState(false)
  const [theme, setTheme] = useState<Theme>('dark')
  const [menuOpen, setMenuOpen] = useState(false)
  const headerRef = useRef<HTMLElement>(null)
  const tone = useBackdropTone(headerRef, theme, scrolled)
  const overlayRef = useRef<HTMLDivElement>(null)
  const menuLinksRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  useEffect(() => {
    const current = document.documentElement.getAttribute('data-theme') as Theme
    setTheme(current === 'light' ? 'light' : 'dark')
  }, [])

  // Close menu on route change
  useEffect(() => {
    closeMenu()
  }, [pathname])

  // GSAP overlay animation
  useEffect(() => {
    const overlay = overlayRef.current
    const links = menuLinksRef.current
    if (!overlay) return

    if (menuOpen) {
      document.body.style.overflow = 'hidden'
      // autoAlpha also toggles visibility: the closed menu stays out of keyboard reach
      gsap.fromTo(overlay, { autoAlpha: 0 }, { autoAlpha: 1, duration: prefersReducedMotion() ? 0 : 0.25, ease: 'power2.out', overwrite: true })
      if (links && !prefersReducedMotion()) {
        gsap.fromTo(
          links.children,
          { opacity: 0, x: 20 },
          { opacity: 1, x: 0, duration: 0.3, stagger: 0.06, ease: 'power3.out', delay: 0.1 }
        )
      }
    } else {
      document.body.style.overflow = ''
      gsap.to(overlay, { autoAlpha: 0, duration: prefersReducedMotion() ? 0 : 0.2, ease: 'power2.in', overwrite: true })
      return
    }

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])

  const closeMenu = () => setMenuOpen(false)

  // A case study keeps its section highlighted
  const isActive = (href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href))

  const toggleTheme = () => {
    const next: Theme = theme === 'dark' ? 'light' : 'dark'
    document.documentElement.classList.add('theme-changing')
    document.documentElement.setAttribute('data-theme', next)
    try { localStorage.setItem('theme', next) } catch (_) {}
    setTheme(next)
    setTimeout(() => document.documentElement.classList.remove('theme-changing'), 350)
  }

  return (
    <>
      <header
        ref={headerRef}
        // The glass takes the theme of what is behind it, which can differ from the page's
        data-theme={scrolled ? tone : undefined}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'py-3 glass border-b' : 'py-5'
        }`}
      >
        <nav className="page-column flex items-center justify-between">
          <Link
            href="/"
            className="font-bold text-sm tracking-tight text-text decoration-accent decoration-2 underline-offset-4 hover:underline"
          >
            MF
          </Link>

          {/* Desktop nav links */}
          <ul className="hidden md:flex items-center gap-1">
            {NAV_ITEMS.map(({ href, key }) => (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={isActive(href) ? 'page' : undefined}
                  className={`px-4 py-2 text-sm rounded-full transition-colors ${
                    isActive(href)
                      ? 'font-medium text-text bg-surface'
                      : 'text-muted hover:text-text hover:bg-surface/60'
                  }`}
                >
                  {t.nav[key]}
                </Link>
              </li>
            ))}
          </ul>

          {/* Desktop right controls */}
          <div className="hidden md:flex items-center gap-2">
            <Link
              href="/design-system"
              aria-label={t.nav.designSystem}
              title={t.nav.designSystem}
              className="p-2 rounded-full text-muted hover:text-accent hover:bg-surface transition-colors"
            >
              <ColorSwatchIcon />
            </Link>
            <button
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? t.nav.toLight : t.nav.toDark}
              className="p-2 rounded-full text-muted hover:text-text hover:bg-surface transition-colors"
            >
              {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
            </button>
            <LangToggle />
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary px-4 py-2 ml-2"
            >
              {t.bookCall}
            </a>
          </div>

          {/* Mobile right controls: lang · DS icon · theme toggle · burger */}
          <div className="md:hidden flex items-center gap-2">
            <LangToggle />
            <Link
              href="/design-system"
              aria-label={t.nav.designSystem}
              title={t.nav.designSystem}
              className="p-2 rounded-full text-muted hover:text-accent hover:bg-surface transition-colors"
            >
              <ColorSwatchIcon />
            </Link>
            <button
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? t.nav.toLight : t.nav.toDark}
              className="p-2 rounded-full text-muted hover:text-text hover:bg-surface transition-colors"
            >
              {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
            </button>
            <button
              onClick={() => setMenuOpen(true)}
              aria-label={t.nav.openMenu}
              className="p-2 rounded-full text-text hover:text-accent hover:bg-surface transition-colors"
            >
              <BurgerIcon />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile full-screen overlay */}
      <div
        ref={overlayRef}
        className="fixed inset-0 z-[100] flex flex-col md:hidden"
        style={{ background: 'var(--bg)', opacity: 0, visibility: 'hidden' }}
        aria-modal="true"
        role="dialog"
        aria-label={t.nav.navMenu}
      >
        {/* Overlay header */}
        <div className="flex items-center justify-between px-6 py-5">
          <Link
            href="/"
            onClick={closeMenu}
            className="font-bold text-sm tracking-tight text-text"
          >
            MF
          </Link>
          <div className="flex items-center gap-2">
            <LangToggle />
            <Link
              href="/design-system"
              onClick={closeMenu}
              aria-label={t.nav.designSystem}
              className="p-2 rounded-full text-muted hover:text-accent transition-colors"
            >
              <ColorSwatchIcon />
            </Link>
            <button
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? t.nav.toLight : t.nav.toDark}
              className="p-2 rounded-full text-muted hover:text-text transition-colors"
            >
              {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
            </button>
            <button
              onClick={closeMenu}
              aria-label={t.nav.closeMenu}
              className="p-2 rounded-full text-muted hover:text-text transition-colors"
            >
              <CloseIcon />
            </button>
          </div>
        </div>

        {/* Nav links: vertically centered */}
        <div
          ref={menuLinksRef}
          className="flex flex-col items-center justify-center flex-1 gap-8"
        >
          {NAV_ITEMS.map(({ href, key }) => (
            <Link
              key={href}
              href={href}
              onClick={closeMenu}
              aria-current={isActive(href) ? 'page' : undefined}
              className={`text-3xl font-medium transition-colors ${
                isActive(href) ? 'text-accent' : 'text-text hover:text-accent'
              }`}
            >
              {t.nav[key]}
            </Link>
          ))}

          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={closeMenu}
            className="btn-primary mt-4"
          >
            {t.bookCall}
          </a>
        </div>
      </div>
    </>
  )
}
