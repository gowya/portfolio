import type { Metadata } from 'next'
import GuidesView from '@/components/guides/GuidesView'

export const metadata: Metadata = {
  title: 'Guides : créer ou améliorer un SaaS',
  description:
    'Choisir les écrans d’un MVP, améliorer une app Lovable, réussir une modale d’upgrade : des méthodes tirées de vrais projets, avec leurs écrans et leurs chiffres.',
  alternates: { canonical: '/guides' },
}

export default function GuidesPage() {
  return <GuidesView />
}
