'use client'

import Image from 'next/image'
import Timeline from '@/components/about/Timeline'
import { useLang, getAbout } from '@/lib/i18n'
import { BOOKING_URL, LINKEDIN_URL } from '@/lib/links'

export default function AboutView() {
  const { t, lang } = useLang()
  const { bio, experiences, formations } = getAbout(lang)

  return (
    <div className="min-h-screen pt-32 pb-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-16 lg:gap-24">

          {/* Left • sticky sidebar */}
          <aside className="lg:sticky lg:top-32 lg:self-start">

            {/* Photo */}
            <div className="relative w-40 h-40 rounded-2xl overflow-hidden mb-6 border border-border">
              <Image
                src="/margaux.png"
                alt="Margaux Francillard"
                fill
                sizes="160px"
                className="object-cover"
                priority
              />
            </div>

            <h1 className="page-title mb-6">
              Margaux
              <br />
              Francillard
            </h1>
            <p className="text-muted text-base leading-relaxed mb-8 whitespace-pre-line">{bio}</p>

            <div className="flex flex-col gap-3 mb-10">
              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary w-fit"
              >
                {t.bookCall}
              </a>
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary w-fit"
              >
                LinkedIn
              </a>
            </div>

            {/* Skills */}
            <div className="pt-8 border-t border-border">
              <p className="section-label mb-4">{t.about.skillsLabel}</p>
              <div className="flex flex-wrap gap-2">
                {t.about.skills.map((skill) => (
                  <span key={skill} className="tag">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </aside>

          {/* Right • timeline */}
          <div>
            <Timeline experiences={experiences} formations={formations} />
          </div>
        </div>
      </div>
    </div>
  )
}
