'use client'

import Link from 'next/link'
import { useLang } from '@/lib/i18n'
import { getGuideBySlug } from '@/lib/guides'
import BlockRenderer from '@/components/ui/BlockRenderer'
import BookingBlock from '@/components/ui/BookingBlock'

export default function GuideArticle({ slug }: { slug: string }) {
  const { t, lang } = useLang()
  const guide = getGuideBySlug(slug, lang)
  if (!guide) return null

  return (
    <article className="max-w-3xl mx-auto px-6 pt-28 pb-16">
      <Link href="/guides" className="text-muted text-sm underline underline-offset-4 hover:text-text transition-colors">
        {t.guides.back}
      </Link>

      <h1 className="font-display font-bold text-4xl sm:text-5xl text-text mt-10 mb-8 leading-tight">
        {guide.title}
      </h1>
      <p className="text-text/80 text-lg sm:text-xl leading-relaxed border-l-2 border-accent pl-6 mb-16">
        {guide.intro}
      </p>

      {guide.sections.map((section) => (
        <section key={section.title} className="mb-14">
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-text mb-6">{section.title}</h2>
          {section.blocks.map((block, i) => (
            <BlockRenderer key={i} block={block} />
          ))}
        </section>
      ))}

      <section className="border-t border-border pt-10 mb-10">
        <h2 className="section-label mb-4">{t.goFurther}</h2>
        <ul className="space-y-3">
          {guide.related.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="text-text underline underline-offset-4 hover:text-accent transition-colors">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <BookingBlock />
    </article>
  )
}
