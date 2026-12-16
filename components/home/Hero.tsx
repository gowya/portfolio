'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import gsap from 'gsap'
import { useLang } from '@/lib/i18n'
import { prefersReducedMotion } from '@/lib/motion'
import { BOOKING_URL, LINKEDIN_URL } from '@/lib/links'
import SelectionFrame from '@/components/ui/SelectionFrame'
import HeroChat from './HeroChat'

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { t } = useLang()

  useEffect(() => {
    // Reduced motion: leave everything in its final state
    if (prefersReducedMotion()) return

    const ctx = gsap.context(() => {
      gsap
        .timeline({ defaults: { ease: 'power4.out' } })
        .from('.hero-headline', { opacity: 0, y: 24, duration: 0.9 })
        .from('.hero-photo', { scale: 0, duration: 0.6 }, '-=0.5')
        .from('.selection-frame', { opacity: 0, scaleX: 0, transformOrigin: 'left center', duration: 0.7 }, '-=0.4')
        .from('.hero-item', { opacity: 0, y: 16, duration: 0.6, stagger: 0.1 }, '-=0.5')
    }, containerRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={containerRef}
      className="relative pt-32 pb-16 px-6"
      style={{ backgroundColor: 'var(--hero-bg)', backgroundImage: 'var(--hero-photo-overlay)' }}
    >
      {/* Reeded glass texture: theme-aware */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: 'var(--hero-reed-top), var(--hero-reed-glow), var(--hero-reed-stripes)',
          backgroundSize: '100% 100%, 100% 100%, 6px 100%',
        }}
      />

      {/* Bottom fade: blends the hero into the page background */}
      <div className="absolute inset-x-0 bottom-0 h-64 pointer-events-none bg-gradient-to-b from-transparent to-bg" />

      <div className="relative max-w-6xl mx-auto w-full">
        <h1
          className="hero-headline mb-8 font-serif text-3xl sm:text-5xl leading-tight sm:leading-tight text-text"
        >
          {t.hero.before}{' '}
          <span className="hero-photo inline-block align-middle w-[1em] h-[1em] rounded-full overflow-hidden">
            <Image src="/margaux.png" alt="" width={128} height={128} priority className="w-full h-full object-cover" />
          </span>{' '}
          {/* Keeps the punctuation attached to the name */}
          <span className="whitespace-nowrap">
            <SelectionFrame>{t.hero.name}</SelectionFrame>.
          </span>{' '}
          {t.hero.main} <span className="text-text/70">{t.hero.secondary}</span>
        </h1>

        <div className="hero-item flex flex-wrap items-center gap-3 mb-12">
          <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="btn-primary">
            {t.bookCall}
          </a>
          <Link href="/projects" className="btn-ghost">
            {t.viewProjects}
          </Link>
          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 py-2 text-sm text-text/70 underline-offset-4 transition-colors hover:text-text hover:underline"
          >
            LinkedIn
          </a>
        </div>

        <div className="hero-item">
          <HeroChat />
        </div>
      </div>
    </section>
  )
}
