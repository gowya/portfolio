'use client'

import Link from 'next/link'
import { useLang } from '@/lib/i18n'
import { BOOKING_URL, LINKEDIN_URL } from '@/lib/links'

const LINK_CLASS = 'text-muted text-sm hover:text-text transition-colors'

export default function Footer() {
  const { t } = useLang()
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-border mt-32">
      <div className="page-column py-10 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-muted text-sm">
          © {year} Margaux Francillard · Montpellier
        </p>

        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
          <Link href="/projects" className={LINK_CLASS}>{t.nav.work}</Link>
          <Link href="/about" className={LINK_CLASS}>{t.nav.about}</Link>
          <Link href="/pricing" className={LINK_CLASS}>{t.nav.pricing}</Link>
          <Link href="/guides" className={LINK_CLASS}>{t.guides.label}</Link>
          <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className={LINK_CLASS}>LinkedIn</a>
          <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className={LINK_CLASS}>{t.bookCall}</a>
        </div>
      </div>
    </footer>
  )
}
