import type { MetadataRoute } from 'next'
import { getAllSlugs } from '@/lib/projects-data'
import { getAllGuideSlugs } from '@/lib/guides'
import { SITE_URL } from '@/lib/links'

const STATIC_PAGES = ['', '/projects', '/about', '/pricing', '/design-system', '/guides']

// Lists every public page. Slugs come from lib/projects and lib/guides,
// so a new case study or guide appears here without touching this file.
export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    ...STATIC_PAGES,
    ...getAllSlugs().map((slug) => `/projects/${slug}`),
    ...getAllGuideSlugs().map((slug) => `/guides/${slug}`),
  ]
  return pages.map((path) => ({ url: `${SITE_URL}${path}` }))
}
