'use client'

import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  createElement,
  type ReactNode,
} from 'react'
import type { Lang } from './types'
import { PRICING_EN, PRICING_FR } from './pricing-data'
import { typeset } from './typography'

export type { Lang }

// Single import surface for content: components pull data accessors from here too.
export {
  getAllProjects,
  getFeaturedProjects,
  getProjectBySlug,
  getAllSlugs,
  getAbout,
} from './projects-data'

// ─── Strings ──────────────────────────────────────────────────────────────────

const UI_FR = {
  // One label per action, everywhere on the site
  bookCall: 'Réserver un appel',
  bookingTitle: 'Vous avez un SaaS à créer ou à améliorer ?',
  viewPricing: 'Voir les tarifs',
  goFurther: 'Pour aller plus loin',
  viewProjects: 'Voir mes projets',
  viewCase: 'Voir l’étude de cas',
  notFound: {
    title: 'Cette page n’existe pas',
    text: 'Le lien est peut-être ancien. Mes projets, eux, sont toujours là.',
  },
  nav: {
    home: 'Accueil',
    work: 'Mes projets',
    about: 'Qui je suis',
    pricing: 'Tarifs',
    designSystem: 'Design System',
    openMenu: 'Ouvrir le menu',
    closeMenu: 'Fermer le menu',
    navMenu: 'Menu de navigation',
    toLight: 'Passer en mode clair',
    toDark: 'Passer en mode sombre',
  },
  hero: {
    before: 'Bonjour, je suis',
    name: 'Margaux',
    main: 'Je vous aide à créer votre SaaS, ou à améliorer celui que vous avez.',
    secondary: 'Senior Product Designer, je rejoins votre équipe et vos devs.',
  },
  chat: {
    title: 'Une question pour Margaux ?',
    note: 'Réponses préparées à l’avance',
    greeting: 'Bonjour ! Vous avez une idée de SaaS, ou un produit déjà en ligne ? Choisissez une question ou écrivez la vôtre.',
    inputLabel: 'Votre question',
    placeholder: 'Écrivez votre question',
    send: 'Envoyer la question',
    typing: 'Un instant…',
    reset: 'Recommencer',
    fallback: 'Je n’ai pas de réponse toute prête à cette question. Le plus simple est d’en parler de vive voix.',
  },
  featured: {
    title: 'Une sélection de projets',
    viewAllProjects: 'Voir tous mes projets',
  },
  aboutCta: {
    title: 'La designer derrière les projets',
    subtitle: 'Senior Product Designer · Ex-Lead Design System chez Waalaxy',
    cta: 'Voir mon parcours',
    skills: ['Product Design', 'Design System', 'Figma'],
  },
  guides: {
    label: 'Guides',
    title: 'Créer ou améliorer votre SaaS',
    subtitle: 'Des méthodes tirées de vrais projets, avec leurs écrans et leurs chiffres.',
    back: 'Tous les guides',
  },
  projectsPage: {
    title: 'Mes projets',
    subtitle:
      'Des SaaS créés ou améliorés, en partant toujours du problème des utilisateurs.',
  },
  projectGrid: {
    all: 'Tous',
    empty: 'Aucun projet pour ce filtre.',
    tags: ['Conversion', 'Design System', 'IA', 'Discovery', 'UX writing', 'Freelance', 'Side project'],
  },
  caseStudy: {
    back: 'Tous les projets',
    liveDemo: 'Voir la démo en ligne',
    role: 'Rôle',
    company: 'Entreprise',
    period: 'Période',
    team: 'Équipe',
    decisions: 'Mes choix de design',
    learnings: "Ce que j'ai retenu",
    previous: 'Projet précédent',
    next: 'Projet suivant',
  },
  about: {
    skillsLabel: 'Compétences',
    skills: [
      'Product Design',
      'Design System',
      'Figma',
      'Storybook',
      'Notion',
      'Discovery',
      'Claude Code',
      'A/B Testing',
      'Mixpanel/PostHog',
      'Micro-interactions',
      'React/Next.js',
      'Suite Adobe',
      'Anglais B2/C1',
    ],
  },
  pricing: PRICING_FR,
  timeline: {
    experience: 'Expériences',
    education: 'Formations',
  },
}

type UIStrings = typeof UI_FR

const UI_EN: UIStrings = {
  bookCall: 'Book a call',
  bookingTitle: 'Do you have a SaaS to build or improve?',
  viewPricing: 'See pricing',
  goFurther: 'Go further',
  viewProjects: 'View my work',
  viewCase: 'View case study',
  notFound: {
    title: 'This page does not exist',
    text: 'The link may be an old one. My work is still here.',
  },
  nav: {
    home: 'Home',
    work: 'Work',
    about: 'About',
    pricing: 'Pricing',
    designSystem: 'Design System',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    navMenu: 'Navigation menu',
    toLight: 'Switch to light mode',
    toDark: 'Switch to dark mode',
  },
  hero: {
    before: 'Hi, I’m',
    name: 'Margaux',
    main: 'I help you build your SaaS, or improve the one you have.',
    secondary: 'Senior Product Designer, I join your team and your devs.',
  },
  chat: {
    title: 'A question for Margaux?',
    note: 'Answers written in advance',
    greeting: 'Hi! Do you have a SaaS idea, or a product already live? Pick a question or type your own.',
    inputLabel: 'Your question',
    placeholder: 'Type your question',
    send: 'Send the question',
    typing: 'One moment…',
    reset: 'Start over',
    fallback: 'I don’t have a ready answer to that one. The easiest way is to talk about it.',
  },
  featured: {
    title: 'Selected work',
    viewAllProjects: 'View all my work',
  },
  aboutCta: {
    title: 'The designer behind the work',
    subtitle: 'Senior Product Designer · Former Design System Lead at Waalaxy',
    cta: 'More about me',
    skills: ['Product Design', 'Design System', 'Figma'],
  },
  guides: {
    label: 'Guides',
    title: 'Build or improve your SaaS',
    subtitle: 'Methods drawn from real projects, with their screens and figures.',
    back: 'All guides',
  },
  projectsPage: {
    title: 'Work',
    subtitle:
      'SaaS products built or improved, always starting from the users’ problem.',
  },
  projectGrid: {
    all: 'All',
    empty: 'No projects match this filter.',
    tags: ['Conversion', 'Design System', 'AI', 'Discovery', 'UX writing', 'Freelance', 'Side project'],
  },
  caseStudy: {
    back: 'All work',
    liveDemo: 'See the live demo',
    role: 'Role',
    company: 'Company',
    period: 'Period',
    team: 'Team',
    decisions: 'My design choices',
    learnings: 'What I took away',
    previous: 'Previous project',
    next: 'Next project',
  },
  about: {
    skillsLabel: 'Skills',
    skills: [
      'Product Design',
      'Design System',
      'Figma',
      'Storybook',
      'Notion',
      'Discovery',
      'Claude Code',
      'A/B Testing',
      'Mixpanel/PostHog',
      'Micro-interactions',
      'React/Next.js',
      'Adobe Suite',
      'English B2/C1',
    ],
  },
  pricing: PRICING_EN,
  timeline: {
    experience: 'Experience',
    education: 'Education',
  },
}

const UI: Record<Lang, UIStrings> = { fr: typeset(UI_FR, 'fr'), en: typeset(UI_EN, 'en') }

// ─── Detection + persistence ────────────────────────────────────────────────

function detectLang(): Lang {
  if (typeof window === 'undefined') return 'fr'
  try {
    const stored = localStorage.getItem('lang')
    if (stored === 'fr' || stored === 'en') return stored
  } catch {
    /* ignore */
  }
  const nav = (navigator.language || '').toLowerCase()
  // English browsers (en, en-US, en-GB, …) → EN. Everything else → FR.
  return nav.startsWith('en') ? 'en' : 'fr'
}

// ─── Context ──────────────────────────────────────────────────────────────────

type LangContextValue = { lang: Lang; setLang: (next: Lang) => void }

const LangContext = createContext<LangContextValue | null>(null)

export function LanguageProvider({ children }: { children: ReactNode }) {
  // Server + first client render use 'fr' (matches the html lang) to avoid a
  // hydration mismatch; the real preference is applied in the effect below.
  const [lang, setLangState] = useState<Lang>('fr')

  useEffect(() => {
    const detected = detectLang()
    setLangState(detected)
    document.documentElement.lang = detected
  }, [])

  const setLang = useCallback((next: Lang) => {
    setLangState(next)
    try {
      localStorage.setItem('lang', next)
    } catch {
      /* ignore */
    }
    document.documentElement.lang = next
  }, [])

  return createElement(LangContext.Provider, { value: { lang, setLang } }, children)
}

export function useLang() {
  const ctx = useContext(LangContext)
  if (!ctx) throw new Error('useLang must be used within a LanguageProvider')
  return { lang: ctx.lang, setLang: ctx.setLang, t: UI[ctx.lang] }
}
