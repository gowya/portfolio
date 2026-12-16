'use client'

import Link from 'next/link'
import { useLang } from '@/lib/i18n'

const NAME = 'mb-4 text-sm font-medium text-text'
const NOTE = 'mt-10 text-sm text-muted'

// The three variants with their real classes: hover or tab through them to see the states
export default function ButtonSpecimens() {
  const { t } = useLang()

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      <div>
        <p className={NAME}>Primary</p>
        {/* Wide row gap: room for the dimensions when the two buttons wrap */}
        <div className="flex flex-wrap items-center gap-x-3 gap-y-10">
          <Link href="/projects" className="btn-primary">{t.viewProjects}</Link>
          <Link href="/projects" className="btn-primary btn-sm">{t.viewProjects}</Link>
        </div>
        <p className={NOTE}>Hover: becomes a selected Figma frame, with its dimensions.</p>
      </div>
      <div>
        <p className={NAME}>Secondary</p>
        <div className="flex flex-wrap items-center gap-3">
          <Link href="/projects" className="btn-secondary">{t.viewProjects}</Link>
          <button type="button" aria-pressed="true" className="btn-secondary btn-sm">{t.projectGrid.all}</button>
        </div>
        <p className={NOTE}>Same hover as Primary. Small size (filters, suggestions): accent outline and tint, no frame.</p>
      </div>
      <div>
        <p className={NAME}>Link</p>
        <div className="flex min-h-11 items-center">
          <Link href="/projects" className="link text-sm font-medium">{t.viewCase}</Link>
        </div>
        <p className={NOTE}>Hover: thicker accent line. No line at rest in menus.</p>
      </div>
    </div>
  )
}
