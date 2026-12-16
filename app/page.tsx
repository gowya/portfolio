import type { Metadata } from 'next'
import Hero from '@/components/home/Hero'
import FeaturedProjects from '@/components/home/FeaturedProjects'
import AboutCTA from '@/components/home/AboutCTA'

export const metadata: Metadata = {
  title: 'Product Designer freelance pour SaaS B2B | Margaux Francillard',
  description:
    'Senior Product Designer freelance, à Montpellier et à distance. Je vous aide à créer votre SaaS ou à améliorer celui que vous avez, avec votre équipe et vos devs.',
  alternates: { canonical: '/' },
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedProjects />
      <AboutCTA />
    </>
  )
}
