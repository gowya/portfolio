export type Lang = 'fr' | 'en'

export interface Project {
  id: string
  slug: string
  title: string
  description: string
  coverImage: string | null
  tags: string[]
  caseStudyUrl: string | null
  featured: boolean
}

export interface Experience {
  id: string
  company: string
  role: string
  period: string
  description: string
  // Slugs of the case studies from this job, linked under its description
  caseStudies?: string[]
}

export interface Formation {
  id: string
  school: string
  degree: string
  year: string
}

export interface AboutContent {
  bio: string
  experiences: Experience[]
  formations: Formation[]
}

// ─── Case study content types ────────────────────────────────────────────────

export type Block =
  | { type: 'p'; text: string }
  | { type: 'h3'; text: string }
  | { type: 'quote'; text: string; source?: string }
  | { type: 'img'; src: string; caption?: string; portrait?: boolean }
  | { type: 'grid'; images: Array<{ src: string; caption?: string }> }
  | { type: 'video'; src: string; poster?: string; caption?: string; autoplay?: boolean }
  | { type: 'list'; items: string[] }
  | { type: 'callout'; text: string }
  // Paragraphe avec un petit schéma de couches empilées à sa droite (dessous sur mobile).
  // Les couches se lisent de haut en bas : la dernière est le socle.
  | { type: 'layers'; text: string; layers: Array<{ name: string; detail: string }>; caption?: string }
  | { type: 'link'; href: string; label: string }

export interface CaseStudySection {
  title: string
  blocks: Block[]
}

// A design choice, summed up on a card under the cover
export interface Decision {
  title: string
  text: string
}

export interface ProjectDetail extends Project {
  // Titre lu par Google, quand il doit différer du titre affiché. Google ne voit que la version FR.
  seoTitle?: string
  coverVideo?: string
  tagline: string
  role: string
  company: string
  period: string
  status: string
  team?: string
  decisions: Decision[]
  intro: string
  sections: CaseStudySection[]
  learnings: string
}

// ─── Guides ──────────────────────────────────────────────────────────────────

export interface Guide {
  slug: string
  title: string
  description: string
  intro: string
  sections: CaseStudySection[]
  // Case studies that back up the guide
  related: Array<{ href: string; label: string }>
}

// One guide in both languages: same slug in fr and en.
export type LocalizedGuide = Record<Lang, Guide>

// One case study in both languages: same slug and id in fr and en.
export type LocalizedProject = Record<Lang, ProjectDetail>
