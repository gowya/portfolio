'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import DecisionCards from '@/components/projects/DecisionCards'
import BlockRenderer from '@/components/ui/BlockRenderer'
import BookingBlock from '@/components/ui/BookingBlock'
import { useLang, getProjectBySlug, getAllProjects } from '@/lib/i18n'
import { prefersReducedMotion } from '@/lib/motion'

gsap.registerPlugin(ScrollTrigger)

// ─── Main component ───────────────────────────────────────────────────────────

export default function CaseStudy({ slug }: { slug: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const { t, lang } = useLang()

  const project = getProjectBySlug(slug, lang)

  // adjacent project navigation
  const all = getAllProjects(lang)
  const idx = all.findIndex((p) => p.slug === slug)
  const prev = all[idx - 1] ?? null
  const next = all[idx + 1] ?? null

  useEffect(() => {
    if (prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.from('.cs-header > *', {
        opacity: 0,
        y: 20,
        duration: 0.7,
        stagger: 0.08,
        ease: 'power3.out',
      })

      gsap.from('.cs-section', {
        opacity: 0,
        y: 28,
        duration: 0.7,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.cs-section',
          start: 'top 88%',
          once: true,
        },
      })
    }, ref)

    return () => ctx.revert()
  }, [slug])

  if (!project) return null

  return (
    <div ref={ref} className="min-h-screen pt-24 pb-32">
      {/* Back navigation */}
      <div className="page-column mb-12">
        <Link
          href="/projects"
          className="text-muted text-sm underline underline-offset-4 hover:text-text transition-colors"
        >
          {t.caseStudy.back}
        </Link>
      </div>

      {/* Header */}
      <header className="page-column mb-14 cs-header">
        <div className="flex flex-wrap gap-2 mb-6">
          {project.tags.map((tag) => (
            <span key={tag} className="tag">
              {tag}
            </span>
          ))}
          <span className="tag">{project.status}</span>
        </div>

        <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl text-text mb-6 tracking-tight leading-[1.05]">
          {project.title}
        </h1>

        <p className="text-muted text-lg mb-8 max-w-2xl leading-relaxed">
          {project.tagline}
        </p>

        {/* Enveloppé : GSAP anime le bloc, la transition CSS du bouton ne se bat pas avec lui */}
        {project.caseStudyUrl && (
          <div className="mb-8">
            <a
              href={project.caseStudyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              {t.caseStudy.liveDemo}
            </a>
          </div>
        )}

        <div className="flex flex-wrap gap-x-6 gap-y-2 text-muted text-sm border-t border-border pt-6">
          <span>
            <span className="text-text/60 mr-1.5">{t.caseStudy.role}</span>
            {project.role}
          </span>
          <span>
            <span className="text-text/60 mr-1.5">{t.caseStudy.company}</span>
            {project.company}
          </span>
          <span>
            <span className="text-text/60 mr-1.5">{t.caseStudy.period}</span>
            {project.period}
          </span>
          {project.team && (
            <span>
              <span className="text-text/60 mr-1.5">{t.caseStudy.team}</span>
              {project.team}
            </span>
          )}
        </div>
      </header>

      {/* Cover image */}
      {project.coverVideo ? (
        <div className="page-column mb-16">
          <div className="relative aspect-[16/9] rounded-2xl overflow-hidden border border-border bg-bg-card">
            <video
              src={project.coverVideo}
              poster={project.coverImage ?? undefined}
              autoPlay
              muted
              loop
              playsInline
              controls
              preload="auto"
              className="absolute inset-0 w-full h-full object-cover"
              aria-label={project.title}
            />
          </div>
        </div>
      ) : project.coverImage && (
        <div className="page-column mb-16">
          <div className="relative aspect-[16/9] rounded-2xl overflow-hidden border border-border">
            <Image
              src={project.coverImage}
              alt={project.title}
              fill
              sizes="(max-width: 1280px) 100vw, 1152px"
              className="object-cover"
              priority
            />
          </div>
        </div>
      )}

      <div className="page-column mb-20">
        <DecisionCards title={t.caseStudy.decisions} decisions={project.decisions} />
      </div>

      {/* Intro */}
      {project.intro && (
        <div className="max-w-3xl mx-auto px-6 mb-16">
          <p className="text-text/80 text-lg sm:text-xl leading-relaxed border-l-2 border-accent pl-6">
            {project.intro}
          </p>
        </div>
      )}

      {/* Sections */}
      <div className="max-w-3xl mx-auto px-6">
        {project.sections.map((section, si) => (
          <section key={si} className="cs-section mb-16">
            <div className="mb-7">
              <p className="section-label mb-2">
                {String(si + 1).padStart(2, '0')}
              </p>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-text">
                {section.title}
              </h2>
            </div>
            {section.blocks.map((block, bi) => (
              <BlockRenderer key={bi} block={block} />
            ))}
          </section>
        ))}

        {/* Learnings */}
        {project.learnings && (
          <div className="cs-section bg-bg-card border border-border rounded-2xl p-8 mb-16">
            <p className="section-label mb-4">{t.caseStudy.learnings}</p>
            <p className="text-text/85 leading-relaxed text-[1.0625rem]">
              {project.learnings}
            </p>
          </div>
        )}

        <BookingBlock withPricing />
      </div>

      {/* Adjacent project nav */}
      {(prev || next) && (
        <div className="page-column mt-24">
          <div className="flex justify-between gap-4 pt-10 border-t border-border">
            {prev ? (
              <Link
                href={`/projects/${prev.slug}`}
                className="group flex flex-col gap-1 max-w-xs"
              >
                <span className="text-muted text-xs">
                  {t.caseStudy.previous}
                </span>
                <span className="text-text text-sm font-medium leading-snug group-hover:text-accent transition-colors">
                  {prev.title}
                </span>
              </Link>
            ) : (
              <span />
            )}

            {next && (
              <Link
                href={`/projects/${next.slug}`}
                className="group flex flex-col gap-1 max-w-xs text-right ml-auto"
              >
                <span className="text-muted text-xs">
                  {t.caseStudy.next}
                </span>
                <span className="text-text text-sm font-medium leading-snug group-hover:text-accent transition-colors">
                  {next.title}
                </span>
              </Link>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
