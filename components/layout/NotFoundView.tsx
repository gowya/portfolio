'use client'

import Link from 'next/link'
import { useLang } from '@/lib/i18n'

export default function NotFoundView() {
  const { t } = useLang()
  return (
    <div className="page-column pt-40 pb-16">
      <h1 className="page-title max-w-3xl mb-4">{t.notFound.title}</h1>
      <p className="text-muted text-lg max-w-xl leading-relaxed mb-8">{t.notFound.text}</p>
      <Link href="/projects" className="btn-primary">{t.viewProjects}</Link>
    </div>
  )
}
