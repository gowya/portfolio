import { BOOKING_URL } from './links'
import type { Lang } from './types'
import { typeset } from './typography'

// Answers of the hero chat. No AI behind it: every answer is written here, and a typed
// question is matched to one of them by keyword. Order is priority: on equal scores, the
// first answer wins. Prices repeat lib/pricing-data.ts: update both together.

// Clickable questions under the input, in display order
export const SUGGESTED_IDS = ['create', 'improve', 'price', 'team', 'proof']

export interface ChatAnswer {
  id: string
  question: string
  answer: string
  // Shown one after the other while the answer "is being written"
  waiting: string[]
  link?: { label: string; href: string }
  // Lowercase, no accents. A single word matches the start of a typed word ("tarif" finds
  // "tarifs"); an expression matches anywhere in the sentence and counts double.
  keywords: string[]
}

const CHAT_FR: ChatAnswer[] = [
  {
    id: 'price',
    question: 'Combien ça coûte ?',
    waiting: ['Je sors la calculette…', 'Promis, pas de prix caché…'],
    answer:
      'Pour créer votre SaaS, le design de votre MVP démarre à 2 199 €, en 3 semaines et sans engagement. Pour un produit déjà en ligne, le Diagnostic est à 890 €, déduits du premier mois. Ensuite, c’est dès 3 590 € par mois pour 2 à 3 jours par semaine.',
    link: { label: 'Voir les tarifs', href: '/pricing' },
    keywords: ['prix', 'tarif', 'cout', 'budget', 'tjm', 'devis', 'cher', 'euro', 'factur', 'combien'],
  },
  {
    id: 'create',
    question: 'Je veux créer mon SaaS',
    waiting: ['Ooh, un nouveau projet…', 'J’ouvre une page blanche dans Figma…'],
    answer:
      'On part du problème de vos futurs utilisateurs. En 3 semaines, je conçois votre MVP : le parcours principal avec 3 fonctionnalités maximum, les écrans clés et un prototype cliquable. C’est dès 2 199 €, sans engagement.',
    link: { label: 'Voir l’offre MVP', href: '/pricing' },
    keywords: ['creer', 'lancer', 'idee', 'zero', 'mvp', 'startup', 'nouveau produit', 'nouvelle app'],
  },
  {
    id: 'improve',
    question: 'Je veux améliorer mon SaaS',
    waiting: ['Je mets mes lunettes d’utilisatrice…', 'Je cherche où ça coince…'],
    answer:
      'Je commence par un Diagnostic d’une semaine, à 890 € : j’audite votre parcours principal, je classe ce qui freine le plus et je repense votre écran le plus critique.',
    link: { label: 'Voir le Diagnostic', href: '/pricing' },
    keywords: ['amelior', 'refonte', 'refaire', 'audit', 'diagnostic', 'conversion', 'convert', 'churn', 'onboarding', 'activation', 'ergonomie'],
  },
  {
    id: 'team',
    question: 'Comment vous travaillez avec les devs ?',
    waiting: ['Je demande l’avis des devs…', 'Ils ont dit oui…'],
    answer:
      'Je rejoins votre équipe et vos outils : Slack, Linear, Jira ou ClickUp. Je conçois avec vos devs dès le départ. Et si ça vous aide, je peux aussi livrer l’interface dans votre code, relue par eux.',
    link: { label: 'Voir mon parcours', href: '/about' },
    keywords: ['equipe', 'dev', 'develop', 'integr', 'code', 'coder', 'codez', 'github', 'slack', 'jira', 'linear', 'stack', 'react', 'figma', 'methode'],
  },
  {
    id: 'proof',
    question: 'Montrez-moi un résultat',
    waiting: ['Je fouille dans mes dossiers…', 'J’en ai un bon…'],
    answer:
      'Chez Waalaxy, j’ai conçu l’essai gratuit avec carte bancaire. Le nombre de premiers abonnements Business a été multiplié par 2,5.',
    link: { label: 'Lire l’étude de cas', href: '/projects/trial-by-card' },
    keywords: ['resultat', 'projet', 'exemple', 'preuve', 'reference', 'client', 'portfolio', 'etude', 'chiffre'],
  },
  {
    id: 'availability',
    question: 'Vous êtes disponible quand ?',
    waiting: ['J’ouvre mon agenda…', 'Je copie le lien…'],
    answer: 'Mon agenda est en ligne. Choisissez un créneau, et on regarde ensemble votre besoin et votre calendrier.',
    link: { label: 'Voir mes créneaux', href: BOOKING_URL },
    keywords: ['dispo', 'quand', 'agenda', 'creneau', 'appel', 'rdv', 'rendez', 'contact', 'demarrer', 'commencer'],
  },
  {
    id: 'design-system',
    question: 'Vous faites des design systems ?',
    waiting: ['Ah, mon sujet préféré…', 'Je résume, sinon on y est encore demain…'],
    answer:
      'Oui. J’ai construit celui de Waalaxy de zéro : tokens, composants Figma et Storybook, documentation, et accompagnement des équipes.',
    link: { label: 'Voir le projet WAATOM', href: '/projects/design-system' },
    keywords: ['design system', 'composant', 'token', 'storybook', 'waatom', 'bibliotheque'],
  },
  {
    id: 'ai',
    question: 'Mon app est faite avec l’IA, vous pouvez aider ?',
    waiting: ['Je compte les dégradés violets…', 'Rien de grave, ça se soigne…'],
    answer:
      'Oui. Pour une app créée avec Lovable, j’ai audité la page d’accueil et refait le haut de page : 36 couleurs ramenées à 8.',
    link: { label: 'Voir cette refonte', href: '/projects/refonte-app-lovable' },
    keywords: ['ia', 'lovable', 'bolt', 'vibe', 'claude', 'chatgpt', 'cursor', 'no code', 'genere'],
  },
  {
    id: 'location',
    question: 'Vous travaillez à distance ?',
    waiting: ['Je regarde par la fenêtre…', 'Oui, c’est bien Montpellier…'],
    answer: 'Je suis basée à Montpellier et je travaille à distance.',
    keywords: ['distance', 'remote', 'teletravail', 'montpellier', 'ville', 'habit', 'paris', 'bureau', 'presentiel'],
  },
  {
    id: 'experience',
    question: 'Quel est votre parcours ?',
    waiting: ['Je remonte le fil…', 'Je dépoussière mon CV…'],
    answer:
      'Je suis Product Designer depuis 6 ans, dont 3,5 chez Waalaxy, où j’étais aussi Lead Design System.',
    link: { label: 'Voir mon parcours', href: '/about' },
    keywords: ['parcours', 'experience', 'waalaxy', 'senior', 'formation', 'cv', 'qui etes', 'competence'],
  },
  {
    id: 'confidentiality',
    question: 'Et la confidentialité ?',
    waiting: ['Je ferme la porte…', 'Ça reste entre nous…'],
    answer: 'Je signe un NDA si vous le souhaitez, et je n’ai accès qu’aux outils nécessaires à la mission.',
    keywords: ['nda', 'confidenti', 'secret', 'securite', 'donnees'],
  },
  // Last on purpose: any other match wins over a greeting
  {
    id: 'hello',
    question: 'Bonjour',
    waiting: ['Je pose mon chaï latté…', 'J’arrive…'],
    answer: 'Bonjour ! Vous voulez créer un SaaS, ou améliorer le vôtre ?',
    keywords: ['bonjour', 'salut', 'hello', 'coucou', 'bonsoir'],
  },
]

const CHAT_EN: ChatAnswer[] = [
  {
    id: 'price',
    question: 'How much does it cost?',
    waiting: ['Getting my calculator out…', 'No hidden fees, promise…'],
    answer:
      'To build your SaaS, the design of your MVP starts at €2,199, in 3 weeks and with no commitment. For a product already live, the Diagnostic is €890, deducted from your first month. After that, it starts at €3,590 a month for 2 to 3 days a week.',
    link: { label: 'See pricing', href: '/pricing' },
    keywords: ['price', 'pricing', 'cost', 'budget', 'rate', 'quote', 'expensive', 'euro', 'invoice', 'how much'],
  },
  {
    id: 'create',
    question: 'I want to build my SaaS',
    waiting: ['Ooh, a new project…', 'Opening a blank page in Figma…'],
    answer:
      'We start from the problem your future users have. In 3 weeks, I design your MVP: the main journey with up to 3 features, the key screens and a clickable prototype. It starts at €2,199, with no commitment.',
    link: { label: 'See the MVP offer', href: '/pricing' },
    keywords: ['build', 'create', 'launch', 'idea', 'scratch', 'mvp', 'startup', 'new product', 'new app'],
  },
  {
    id: 'improve',
    question: 'I want to improve my SaaS',
    waiting: ['Putting my user glasses on…', 'Looking for what gets in the way…'],
    answer:
      'I start with a one-week Diagnostic, at €890: I audit your main user journey, rank what slows people down the most and redesign your most critical screen.',
    link: { label: 'See the Diagnostic', href: '/pricing' },
    keywords: ['improv', 'redesign', 'audit', 'diagnostic', 'conversion', 'convert', 'churn', 'onboarding', 'activation', 'usability'],
  },
  {
    id: 'team',
    question: 'How do you work with developers?',
    waiting: ['Checking with the devs…', 'They said yes…'],
    answer:
      'I join your team and your tools: Slack, Linear, Jira or ClickUp. I design with your devs from the start. And if it helps, I can also ship the interface in your code, reviewed by them.',
    link: { label: 'See my background', href: '/about' },
    keywords: ['team', 'dev', 'engineer', 'integrat', 'code', 'coding', 'github', 'slack', 'jira', 'linear', 'stack', 'react', 'figma', 'process'],
  },
  {
    id: 'proof',
    question: 'Show me a result',
    waiting: ['Digging through my files…', 'Got a good one…'],
    answer:
      'At Waalaxy, I designed the card-required free trial. The number of first Business subscriptions was multiplied by 2.5.',
    link: { label: 'Read the case study', href: '/projects/trial-by-card' },
    keywords: ['result', 'project', 'example', 'proof', 'reference', 'client', 'portfolio', 'case stud', 'number'],
  },
  {
    id: 'availability',
    question: 'When are you available?',
    waiting: ['Opening my calendar…', 'Looking for a slot without meetings…'],
    answer: 'My calendar is online. Pick a slot, and we will go through your needs and your timeline together.',
    link: { label: 'See my slots', href: BOOKING_URL },
    keywords: ['availab', 'when', 'calendar', 'slot', 'call', 'meeting', 'contact', 'start'],
  },
  {
    id: 'design-system',
    question: 'Do you build design systems?',
    waiting: ['Ah, my favourite topic…', 'Keeping it short, or we’ll be here tomorrow…'],
    answer:
      'Yes. I built the Waalaxy one from scratch: tokens, Figma and Storybook components, documentation, and support for the teams.',
    link: { label: 'See the WAATOM project', href: '/projects/design-system' },
    keywords: ['design system', 'component', 'token', 'storybook', 'waatom', 'library'],
  },
  {
    id: 'ai',
    question: 'My app was made with AI, can you help?',
    waiting: ['Counting the purple gradients…', 'Nothing serious, it can be treated…'],
    answer:
      'Yes. For an app built with Lovable, I audited the homepage and redesigned the top of it, taking 36 colours down to 8.',
    link: { label: 'See this redesign', href: '/projects/refonte-app-lovable' },
    keywords: ['ai', 'lovable', 'bolt', 'vibe', 'claude', 'chatgpt', 'cursor', 'no code', 'generated'],
  },
  {
    id: 'location',
    question: 'Do you work remotely?',
    waiting: ['Looking out of the window…', 'Yes, still Montpellier…'],
    answer: 'I am based in Montpellier, France, and I work remotely.',
    keywords: ['remote', 'location', 'based', 'montpellier', 'france', 'city', 'office', 'where', 'live'],
  },
  {
    id: 'experience',
    question: 'What is your background?',
    waiting: ['Going back in time…', 'Dusting off my resume…'],
    answer:
      'I have been a Product Designer for 6 years, including 3.5 at Waalaxy, where I was also Design System Lead.',
    link: { label: 'See my background', href: '/about' },
    keywords: ['background', 'experience', 'waalaxy', 'senior', 'education', 'resume', 'cv', 'who are', 'skill'],
  },
  {
    id: 'confidentiality',
    question: 'What about confidentiality?',
    waiting: ['Closing the door…', 'This stays between us…'],
    answer: 'I sign an NDA if you want one, and I only access the tools the work needs.',
    keywords: ['nda', 'confidenti', 'secret', 'security', 'data'],
  },
  {
    id: 'hello',
    question: 'Hello',
    waiting: ['Putting my coffee down…', 'On my way…'],
    answer: 'Hi! Do you want to build a SaaS, or improve yours?',
    keywords: ['hello', 'hi', 'hey', 'good morning'],
  },
]

export const CHAT: Record<Lang, ChatAnswer[]> = {
  fr: typeset(CHAT_FR, 'fr'),
  en: typeset(CHAT_EN, 'en'),
}

// Same thing when no answer matches the question
export const FALLBACK_WAITING: Record<Lang, string[]> = {
  fr: ['Alors là, vous me posez une colle…', 'Je demande à Poppy, mon chien…'],
  en: ['Now that’s a tricky one…', 'Asking Poppy, my dog…'],
}

const normalize = (text: string) =>
  text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()

// Short keywords ("ia", "cv", "dev") must match the whole word, give or take a plural
const matchesWord = (word: string, keyword: string) =>
  keyword.length <= 3 ? word === keyword || word === `${keyword}s` : word.startsWith(keyword)

// Returns the id of the best answer, or null when nothing matches
export function findAnswerId(input: string, lang: Lang): string | null {
  const sentence = ` ${normalize(input)} `
  const words = sentence.trim().split(' ')
  let best: { id: string; score: number } | null = null

  for (const { id, keywords } of CHAT[lang]) {
    const score = keywords.reduce((sum, keyword) => {
      if (keyword.includes(' ')) return sum + (sentence.includes(` ${keyword}`) ? 2 : 0)
      return sum + (words.some((word) => matchesWord(word, keyword)) ? 1 : 0)
    }, 0)
    if (score > 0 && (!best || score > best.score)) best = { id, score }
  }
  return best?.id ?? null
}
