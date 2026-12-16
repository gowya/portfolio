import type { Metadata } from 'next'

// The page is a client component: its metadata has to live here
export const metadata: Metadata = {
  title: 'Design System',
  description: 'Les couleurs, les textes, les boutons et les cartes de ce portfolio, avec leurs règles d’usage.',
  alternates: { canonical: '/design-system' },
}

export default function DesignSystemLayout({ children }: { children: React.ReactNode }) {
  return children
}
