import type { Metadata } from 'next'
import Hero from '@/components/home/Hero'
import FeaturedProjects from '@/components/home/FeaturedProjects'
import AboutCTA from '@/components/home/AboutCTA'

export const metadata: Metadata = {
  title: 'Margaux Francillard • Product Designer & Lead Design System',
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
