'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import type { Project } from '@/lib/types'
import { applyCardHoverAnimation } from '@/lib/cardHoverAnimation'
import { useLang } from '@/lib/i18n'
import { prefersReducedMotion } from '@/lib/motion'

gsap.registerPlugin(ScrollTrigger)

function ProjectCard({ project }: { project: Project }) {
  const articleRef = useRef<HTMLElement>(null)
  const { t } = useLang()

  useEffect(() => {
    const el = articleRef.current
    if (!el) return

    return applyCardHoverAnimation(el)
  }, [])

  return (
    <Link href={`/projects/${project.slug}`} className="group block project-item">
      <article
        ref={articleRef}
        className="relative border border-border bg-bg-card rounded-2xl overflow-hidden h-full transition-colors will-change-transform group-hover:border-accent/40"
      >
        <div className="relative h-full flex flex-col items-start p-6 sm:p-7">
          <div className="flex flex-wrap gap-2 mb-4">
            {project.tags.map((tag) => (
              <span key={tag} className="tag">
                {tag}
              </span>
            ))}
          </div>

          <h2 className="font-display font-bold text-lg sm:text-xl text-text mb-3 leading-tight transition-colors group-hover:text-accent">
            {project.title}
          </h2>
          <p className="text-muted text-sm leading-relaxed mb-5">
            {project.description}
          </p>

          <span className="select-frame mt-auto text-sm font-medium text-accent">
            {t.viewCase}
          </span>
        </div>
      </article>
    </Link>
  )
}

export default function ProjectGrid({ projects }: { projects: Project[] }) {
  const gridRef = useRef<HTMLDivElement>(null)
  const { t } = useLang()
  const [activeTag, setActiveTag] = useState<string | null>(null)

  const allTags = t.projectGrid.tags

  const filtered = activeTag
    ? projects.filter((p) => p.tags.includes(activeTag))
    : projects

  useEffect(() => {
    if (prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.from('.project-item', {
        opacity: 0,
        y: 32,
        duration: 0.7,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.project-item',
          start: 'top 88%',
          once: true,
        },
      })
    }, gridRef)

    return () => ctx.revert()
  }, [filtered.length])

  return (
    <div ref={gridRef}>
      {/* Tag filter */}
      <div className="flex flex-wrap gap-2 mb-12">
        <button
          onClick={() => setActiveTag(null)}
          aria-pressed={activeTag === null}
          className={`tag cursor-pointer transition-colors ${
            activeTag === null ? 'border-accent/50 text-accent' : 'hover:border-text/30 hover:text-text'
          }`}
        >
          {t.projectGrid.all}
        </button>
        {allTags.map((tag) => (
          <button
            key={tag}
            onClick={() => setActiveTag(activeTag === tag ? null : tag)}
            aria-pressed={activeTag === tag}
            className={`tag cursor-pointer transition-colors ${
              activeTag === tag ? 'border-accent/50 text-accent' : 'hover:border-text/30 hover:text-text'
            }`}
          >
            {tag}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-3 gap-8">
        {filtered.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="text-muted text-center py-16">
          {t.projectGrid.empty}
        </p>
      )}
    </div>
  )
}
