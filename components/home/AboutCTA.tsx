'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useLang } from '@/lib/i18n'
import { prefersReducedMotion } from '@/lib/motion'

gsap.registerPlugin(ScrollTrigger)

export default function AboutCTA() {
  const sectionRef = useRef<HTMLElement>(null)
  const { t } = useLang()

  useEffect(() => {
    if (prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.from('.about-cta-inner', {
        opacity: 0,
        y: 32,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.about-cta-inner',
          start: 'top 80%',
          once: true,
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="px-6 pb-24">
      <div className="max-w-6xl mx-auto">
        <div className="about-cta-inner relative rounded-2xl border border-border bg-bg-card overflow-hidden flex items-stretch">
          {/* Accent glow */}
          <div
            className="glow-accent absolute -top-32 -left-32 w-64 h-64 rounded-full pointer-events-none"
          />

          {/* Left: text content: 60% */}
          <div className="relative flex-[3] p-10 sm:p-14 flex flex-col justify-center min-h-[320px]">
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-text leading-tight mb-4 text-balance">
              {t.aboutCta.title}
            </h2>
            <p className="mb-5 text-sm text-muted leading-relaxed">
              {t.aboutCta.subtitle}
            </p>
            <div className="flex flex-wrap gap-2 mb-8">
              {t.aboutCta.skills.map((skill) => (
                <span
                  key={skill}
                  className="tag"
                >
                  {skill}
                </span>
              ))}
            </div>
            <Link href="/about" className="btn-secondary w-fit">
              {t.aboutCta.cta}
            </Link>
          </div>

          {/* Right: portrait photo: 40% */}
          <div className="relative flex-[2] hidden md:block">
            <Image
              src="/margaux.png"
              alt="Margaux Francillard"
              fill
              sizes="(max-width: 1280px) 40vw, 480px"
              className="object-cover object-top"
            />
            <div
              className="absolute inset-0 pointer-events-none bg-accent/10 mix-blend-multiply"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
