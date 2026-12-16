import type { Metadata } from 'next'
import ProjectsView from '@/components/projects/ProjectsView'

export const metadata: Metadata = {
  title: 'Études de cas UX pour SaaS',
  description:
    'Des SaaS créés ou améliorés, racontés du problème au résultat : essai gratuit, passage à un plan payant, connexion LinkedIn, design system.',
  alternates: { canonical: '/projects' },
}

export default function ProjectsPage() {
  return <ProjectsView />
}
