import type { ProjectDetail, AboutContent, Lang } from './types'
import { PROJECTS_ORDERED } from './projects'
import { ABOUT } from './about-data'
import { typeset } from './typography'

// Content lives in one file per case study (lib/projects/<slug>.ts) and in lib/about-data.ts.
// This module only assembles it and exposes the accessors used by the app.

export const PROJECTS: Record<Lang, ProjectDetail[]> = {
  fr: PROJECTS_ORDERED.map((p) => typeset(p.fr, 'fr')),
  en: PROJECTS_ORDERED.map((p) => typeset(p.en, 'en')),
}

export function getAllProjects(lang: Lang): ProjectDetail[] {
  return PROJECTS[lang]
}

export function getFeaturedProjects(lang: Lang): ProjectDetail[] {
  return PROJECTS[lang].filter((p) => p.featured).slice(0, 3)
}

export function getProjectBySlug(slug: string, lang: Lang = 'fr'): ProjectDetail | undefined {
  return PROJECTS[lang].find((p) => p.slug === slug)
}

export function getAllSlugs(): string[] {
  return PROJECTS.fr.map((p) => p.slug)
}

export function getAbout(lang: Lang): AboutContent {
  return ABOUT[lang]
}
