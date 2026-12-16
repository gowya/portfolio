'use client'

import Link from 'next/link'
import { useLang, getProjectBySlug } from '@/lib/i18n'

// Discreet text links to case studies. Titles come from the project data, and a slug
// whose case study has been removed is skipped.
export default function CaseStudyLinks({ slugs, label }: { slugs: string[]; label?: string }) {
  const { lang } = useLang()
  const projects = slugs.flatMap((slug) => getProjectBySlug(slug, lang) ?? [])
  if (projects.length === 0) return null

  return (
    <div className="mt-4 text-sm">
      {label && <p className="text-muted mb-2">{label}</p>}
      <ul className="flex flex-col gap-2">
        {projects.map(({ slug, title }) => (
          <li key={slug}>
            <Link
              href={`/projects/${slug}`}
              className="text-text underline underline-offset-4 hover:text-accent transition-colors"
            >
              {title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
