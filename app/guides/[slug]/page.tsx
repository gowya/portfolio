import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import GuideArticle from '@/components/guides/GuideArticle'
import { getAllGuideSlugs, getGuideBySlug } from '@/lib/guides'
import { SITE_URL } from '@/lib/links'

type Props = { params: { slug: string } }

export function generateStaticParams() {
  return getAllGuideSlugs().map((slug) => ({ slug }))
}

export function generateMetadata({ params }: Props): Metadata {
  const guide = getGuideBySlug(params.slug)
  if (!guide) return {}
  const url = `/guides/${guide.slug}`
  return {
    title: guide.title,
    description: guide.description,
    alternates: { canonical: url },
    openGraph: {
      type: 'article',
      title: guide.title,
      description: guide.description,
      url,
      images: ['/og-image.png'],
    },
  }
}

export default function GuidePage({ params }: Props) {
  const guide = getGuideBySlug(params.slug)
  if (!guide) notFound()

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: guide.title,
    description: guide.description,
    inLanguage: 'fr',
    url: `${SITE_URL}/guides/${guide.slug}`,
    author: { '@id': `${SITE_URL}/#person` },
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <GuideArticle slug={guide.slug} />
    </>
  )
}
