'use client'

import Link from 'next/link'
import PageHeader from '@/components/layout/PageHeader'
import { useLang } from '@/lib/i18n'
import { getAllGuides } from '@/lib/guides'

export default function GuidesView() {
  const { t, lang } = useLang()

  return (
    <div className="pb-20">
      <PageHeader label={t.guides.label} title={t.guides.title} subtitle={t.guides.subtitle} />

      <ul className="page-column pt-8 grid gap-5 md:grid-cols-3">
        {getAllGuides(lang).map((guide) => (
          <li key={guide.slug}>
            <Link
              href={`/guides/${guide.slug}`}
              className="group block h-full bg-bg-card border border-border rounded-2xl p-6 hover:border-accent/40 transition-colors"
            >
              <h2 className="font-display font-bold text-xl text-text mb-3 group-hover:text-accent transition-colors">
                {guide.title}
              </h2>
              <p className="text-muted text-sm leading-relaxed">{guide.description}</p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
