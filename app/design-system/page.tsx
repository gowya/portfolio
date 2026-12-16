'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'
import gsap from 'gsap'
import { applyCardHoverAnimation } from '@/lib/cardHoverAnimation'
import ColorSwatchIcon from '@/components/ui/ColorSwatchIcon'
import { useLang, getFeaturedProjects } from '@/lib/i18n'
import { prefersReducedMotion } from '@/lib/motion'
import ButtonSpecimens from './ButtonSpecimens'
import GlassSpecimens from './GlassSpecimens'
import HeroSpecimens from './HeroSpecimens'

// ─── Data ─────────────────────────────────────────────────────────────────────

// Swatches are driven by live CSS variables so they stay accurate AND adapt to
// the active theme (dark/light). The "value" shown is the token reference: the
// resolved hex differs per theme, so quoting a fixed hex would be wrong in one of them.
const COLORS: { token: string; group: string; swatch: string; isBorder?: boolean }[] = [
  { token: 'bg',         group: 'Background', swatch: 'bg-bg' },
  { token: 'bg-subtle',  group: 'Background', swatch: 'bg-bg-subtle' },
  { token: 'bg-card',    group: 'Background', swatch: 'bg-bg-card' },
  { token: 'surface',    group: 'Background', swatch: 'bg-surface' },
  { token: 'text',       group: 'Text', swatch: 'bg-text' },
  { token: 'muted',      group: 'Text', swatch: 'bg-muted' },
  { token: 'accent',     group: 'Accent', swatch: 'bg-accent' },
  { token: 'accent-dim', group: 'Accent', swatch: 'bg-accent-dim' },
  { token: 'ember',      group: 'Accent', swatch: 'bg-ember' },
  { token: 'sienna',     group: 'Accent', swatch: 'bg-sienna' },
  { token: 'border',     group: 'Border', swatch: 'border-border', isBorder: true },
]

const RADII = [
  { name: 'none', value: '0px',   note: 'Primary and Secondary on hover' },
  { name: 'lg',   value: '8px',   note: 'swatches, layers' },
  { name: 'xl',   value: '12px',  note: 'figures, media, callouts' },
  { name: '2xl',  value: '16px',  note: 'cards, hero chat' },
  { name: 'full', value: '999px', note: 'buttons, filters, tags, chat input' },
]

type TypeRow = { name: string; spec: string; text: string; className: string }

const SPACING_VALUES = [4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80]

// ─── Primitives ───────────────────────────────────────────────────────────────

const NOTE = 'text-sm text-muted'
const TOKEN = 'font-mono text-xs'

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-16 first:mt-0">
      <h2 className="text-2xl font-semibold text-text mb-6">{title}</h2>
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4">{children}</div>
    </section>
  )
}

function Cell({ title, className, children }: { title: string; className: string; children: React.ReactNode }) {
  return (
    <div className={`bento-cell min-w-0 overflow-hidden rounded-2xl border border-border bg-bg-card p-6 ${className}`}>
      <h3 className="text-base font-semibold text-text mb-6">{title}</h3>
      {children}
    </div>
  )
}

// ─── Live card ────────────────────────────────────────────────────────────────

function LiveCard({ tags, title, description, cta }: { tags: string; title: string; description: string; cta: string }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!ref.current) return
    return applyCardHoverAnimation(ref.current)
  }, [])
  return (
    <div
      ref={ref}
      className="card-link relative overflow-hidden flex flex-col p-5 will-change-transform"
    >
      <div className="relative z-10 flex flex-col flex-1">
        <p className="meta mb-2.5">{tags}</p>
        <h3 className="font-display font-bold text-lg text-text leading-tight mb-2">
          {title}
        </h3>
        <p className="text-muted text-sm leading-relaxed">
          {description}
        </p>
        <div style={{ marginTop: 'auto', paddingTop: '16px' }}>
          <span className="link text-sm font-medium">
            {cta}
          </span>
        </div>
      </div>
    </div>
  )
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function DesignSystemPage() {
  const gridRef = useRef<HTMLDivElement>(null)
  const { t, lang } = useLang()
  const featured = getFeaturedProjects(lang)[0]
  const tags = t.projectGrid.tags
  const cardTags = featured?.tags.slice(0, 3).join(' · ') ?? ''

  // Every style is rendered with its real classes and live site copy, so the specimen
  // cannot drift from production.
  const typeRows: TypeRow[] = [
    { name: 'Page title', spec: '.page-title · Italiana 400 · 44px to 80px', text: t.projectsPage.title, className: 'page-title' },
    { name: 'Section title', spec: 'Inter 700 · 30px, 36px (sm)', text: t.featured.title, className: 'font-display font-bold text-3xl sm:text-4xl text-text' },
    { name: 'Card title', spec: 'Inter 700 · 18px, 20px (sm)', text: featured?.title ?? '', className: 'font-display font-bold text-lg sm:text-xl text-text' },
    { name: 'Lead', spec: '.lead · Inter 400 · 18px, 20px (md) · muted', text: t.pricing.subtitle, className: 'lead' },
    { name: 'Body', spec: 'Inter 400 · 16px', text: t.chat.greeting, className: 'text-base text-text' },
    { name: 'Small', spec: 'Inter 400 · 14px · muted', text: t.pricing.billing, className: 'text-sm text-muted' },
    { name: 'Label', spec: '.section-label · Inter 500 · 12px · ls 0.2em · muted', text: t.pricing.startLabel, className: 'section-label' },
    { name: 'Meta', spec: '.meta · Inter 400 · 12px · ls 0.08em · muted', text: cardTags, className: 'meta' },
  ]

  useEffect(() => {
    if (prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.from('.bento-cell', {
        opacity: 0,
        y: 20,
        duration: 0.5,
        stagger: 0.06,
        ease: 'power3.out',
      })
    }, gridRef)
    return () => ctx.revert()
  }, [])

  return (
    <div className="min-h-screen overflow-x-hidden">
      <header className="pt-32 pb-12 px-4 sm:px-6 max-w-7xl mx-auto">
        <h1 className="page-title">Design System</h1>
        <p className="mt-3 text-base text-muted">Margaux Francillard · Portfolio v1.0 · Internal use only</p>
      </header>

      <div ref={gridRef} className="px-4 sm:px-6 pb-32 max-w-7xl mx-auto">
        <Section title="Foundations">
          <Cell title="Colors" className="md:col-span-12">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-x-4 gap-y-6">
              {COLORS.map(({ token, group, swatch, isBorder }) => (
                <div key={token}>
                  {/* border-[3px]: thicker than border-2 so the border token reads as a colour */}
                  <div className={`h-20 mb-3 rounded-lg ${isBorder ? 'border-[3px]' : 'border border-border'} ${swatch}`} />
                  <p className="text-sm font-medium text-text">{token}</p>
                  <p className={NOTE}>{group}</p>
                </div>
              ))}
            </div>
          </Cell>

          <Cell title="Typography" className="md:col-span-12">
            <div className="divide-y divide-border">
              {typeRows.map(({ name, spec, text, className }) => (
                <div key={name} className="grid grid-cols-1 md:grid-cols-4 gap-2 md:gap-6 md:items-center py-5 first:pt-0 last:pb-0">
                  <div>
                    <p className="text-sm font-medium text-text">{name}</p>
                    <p className={`${TOKEN} mt-1 text-muted`}>{spec}</p>
                  </div>
                  <p className={`md:col-span-3 ${className}`}>{text}</p>
                </div>
              ))}
            </div>
          </Cell>

          <Cell title="Spacing" className="md:col-span-4">
            <div className="flex flex-col gap-3">
              {SPACING_VALUES.map((value) => (
                <div key={value} className="flex items-center gap-4">
                  <p className={`${TOKEN} w-10 text-text`}>{value}px</p>
                  <div className="h-2 rounded-sm bg-accent" style={{ width: value }} />
                </div>
              ))}
            </div>
            <p className={`${NOTE} mt-6`}>Page column: 1152px, 24px sides</p>
          </Cell>

          <Cell title="Radius" className="md:col-span-4">
            <div className="flex flex-col gap-4">
              {RADII.map(({ name, value, note }) => (
                <div key={name} className="flex items-center gap-4">
                  <div className="w-12 h-12 shrink-0 bg-surface border border-muted" style={{ borderRadius: value }} />
                  <div>
                    <p className={`${TOKEN} text-text`}>{name} · {value}</p>
                    <p className={`${NOTE} mt-1`}>{note}</p>
                  </div>
                </div>
              ))}
            </div>
          </Cell>

          <Cell title="Effects" className="md:col-span-4">
            <div className="page-header-bg h-28 rounded-lg border border-border" />
            <p className={`${NOTE} mt-3 mb-6`}>Page header: accent glow and reed stripes</p>
            <div className="relative h-28 rounded-lg border border-border overflow-hidden">
              <div className="glow-accent absolute -top-16 -left-16 w-48 h-48 rounded-full" />
            </div>
            <p className={`${NOTE} mt-3`}>About block: radial accent glow</p>
          </Cell>
        </Section>

        <Section title="Components">
          <Cell title="Buttons and links" className="md:col-span-12">
            <ButtonSpecimens />
          </Cell>

          <Cell title="Cards and tags" className="md:col-span-6">
            <LiveCard
              tags={cardTags}
              title={featured?.title ?? ''}
              description={featured?.description ?? ''}
              cta={t.viewCase}
            />
            <p className={`${NOTE} mt-3`}>Hover: reed overlay, tilt, stronger border and link</p>
            <div className="mt-8 flex flex-wrap gap-2">
              {tags.map((tag) => <span key={tag} className="tag">{tag}</span>)}
            </div>
            <p className={`${NOTE} mt-3`}>Tags are labels. Filters use the small Secondary button.</p>
          </Cell>

          <Cell title="Navigation" className="md:col-span-6">
            <GlassSpecimens />
            <div className="flex flex-wrap items-center gap-6 text-sm font-medium">
              <Link href="/" className="link link-quiet">{t.nav.home}</Link>
              <span aria-current="page" className="link link-quiet">{t.nav.designSystem}</span>
              <Link href="/design-system" aria-label={t.nav.designSystem} className="btn-secondary btn-icon">
                <ColorSwatchIcon />
              </Link>
            </div>
            <p className={`${NOTE} mt-3`}>Menu links show their line on hover and on the current page</p>
          </Cell>

          <Cell title="Hero" className="md:col-span-12">
            <HeroSpecimens />
          </Cell>
        </Section>
      </div>
    </div>
  )
}
