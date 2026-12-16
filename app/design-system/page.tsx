'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'
import gsap from 'gsap'
import { applyCardHoverAnimation } from '@/lib/cardHoverAnimation'
import ColorSwatchIcon from '@/components/ui/ColorSwatchIcon'
import CaseStudyLinks from '@/components/projects/CaseStudyLinks'
import DecisionCards from '@/components/projects/DecisionCards'
import BookingBlock from '@/components/ui/BookingBlock'
import { useLang, getFeaturedProjects } from '@/lib/i18n'
import { prefersReducedMotion } from '@/lib/motion'
import GlassSpecimens from './GlassSpecimens'
import HeroSpecimens from './HeroSpecimens'

// ─── Data ─────────────────────────────────────────────────────────────────────

// Swatches are driven by live CSS variables so they stay accurate AND adapt to
// the active theme (dark/light). The "value" shown is the token reference: the
// resolved hex differs per theme, so quoting a fixed hex would be wrong in one of them.
const COLORS: { token: string; css: string; group: string; swatch: string; isBorder?: boolean }[] = [
  { token: 'bg',         css: '--color-bg',         group: 'Background', swatch: 'bg-bg' },
  { token: 'bg-subtle',  css: '--color-bg-subtle',  group: 'Background', swatch: 'bg-bg-subtle' },
  { token: 'bg-card',    css: '--color-bg-card',    group: 'Background', swatch: 'bg-bg-card' },
  { token: 'surface',    css: '--color-surface',    group: 'Background', swatch: 'bg-surface' },
  { token: 'text',       css: '--color-text',       group: 'Text', swatch: 'bg-text' },
  { token: 'muted',      css: '--color-muted',      group: 'Text', swatch: 'bg-muted' },
  { token: 'accent',     css: '--color-accent',     group: 'Accent', swatch: 'bg-accent' },
  { token: 'accent-dim', css: '--color-accent-dim', group: 'Accent', swatch: 'bg-accent-dim' },
  { token: 'ember',      css: '--color-ember',      group: 'Accent', swatch: 'bg-ember' },
  { token: 'sienna',     css: '--color-sienna',     group: 'Accent', swatch: 'bg-sienna' },
  { token: 'border',     css: '--color-border',     group: 'Border', swatch: 'border-border', isBorder: true },
]

const RADII = [
  { name: 'lg',   value: '8px',   note: 'swatches, layers' },
  { name: 'xl',   value: '12px',  note: 'figures, media, callouts' },
  { name: '2xl',  value: '16px',  note: 'cards' },
  { name: '3xl',  value: '24px',  note: 'hero chat' },
  { name: 'full', value: '999px', note: 'buttons, tags' },
]

type TypeRow = { name: string; spec: string; text: string; className: string }

const SPACING_VALUES = [4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80]

// ─── Primitives ───────────────────────────────────────────────────────────────

const CELL_BASE: React.CSSProperties = {
  background: 'var(--bg-card)',
  border: '0.5px solid var(--border)',
  borderRadius: '16px',
  overflow: 'hidden',
  padding: '24px',
}

const MONO: React.CSSProperties = {
  fontFamily: 'ui-monospace,monospace',
  fontSize: '11px',
  color: 'var(--muted)',
}

function CellLabel({ children }: { children: React.ReactNode }) {
  return (
    <p style={{ fontFamily: 'var(--font-sans)', fontSize: '10px', fontWeight: 500, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--accent)', marginBottom: '4px' }}>
      {children}
    </p>
  )
}

function CellTitle({ children }: { children: React.ReactNode }) {
  return (
    <p style={{ fontFamily: 'var(--font-sans)', fontSize: '13px', fontWeight: 600, color: 'var(--muted)', marginBottom: '20px' }}>
      {children}
    </p>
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
      className="group relative overflow-hidden flex flex-col p-5 rounded-2xl border border-border bg-bg-card transition-colors will-change-transform hover:border-accent/40"
    >
      <div className="relative z-10 flex flex-col flex-1">
        <p className="meta mb-2.5">{tags}</p>
        <h3 className="font-display font-bold text-lg text-text leading-tight mb-2 transition-colors group-hover:text-accent">
          {title}
        </h3>
        <p className="text-muted text-sm leading-relaxed">
          {description}
        </p>
        <div style={{ marginTop: 'auto', paddingTop: '16px' }}>
          <span className="select-frame inline-block text-sm font-medium text-accent">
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
      <style>{`
        /* ── Desktop grid placement ────────────────────────────── */
        .cell-colors     { grid-column: 1 / span 8;  grid-row: 1 / span 2; }
        .cell-spacing    { grid-column: 9 / span 4;  grid-row: 1 / span 2; }
        .cell-typography { grid-column: 1 / span 12; grid-row: 3 / span 2; }
        .cell-buttons    { grid-column: 1 / span 4;  grid-row: 5 / span 2; }
        .cell-tags       { grid-column: 5 / span 4;  grid-row: 5 / span 2; }
        .cell-radius     { grid-column: 9 / span 4;  grid-row: 5 / span 2; }
        .cell-cards      { grid-column: 1 / span 6;  grid-row: 7 / span 3; }
        .cell-nav        { grid-column: 7 / span 6;  grid-row: 7 / span 3; }
        .cell-decisions  { grid-column: 1 / span 12; grid-row: 10 / span 1; }
        .cell-booking    { grid-column: 1 / span 6;  grid-row: 11 / span 1; }
        .cell-links      { grid-column: 7 / span 6;  grid-row: 11 / span 1; }
        .cell-effects    { grid-column: 1 / span 12; grid-row: 12 / span 1; }
        .cell-hero       { grid-column: 1 / span 12; grid-row: 13 / span 1; }

        /* ── Typography inner table ────────────────────────────── */
        .typo-row {
          display: grid;
          grid-template-columns: 140px 220px 1fr;
          gap: 16px;
          align-items: center;
          padding: 14px 0;
        }

        /* ── Colors inner grid ─────────────────────────────────── */
        .colors-grid { display: grid; grid-template-columns: repeat(5, 1fr); gap: 12px; }

        /* ── Nav mockup ────────────────────────────────────────── */

        /* ── Mobile overrides ──────────────────────────────────── */
        @media (max-width: 767px) {
          .bento-grid { grid-template-columns: 1fr !important; gap: 8px !important; }

          .cell-colors,
          .cell-spacing,
          .cell-typography,
          .cell-buttons,
          .cell-tags,
          .cell-radius,
          .cell-cards,
          .cell-nav,
          .cell-decisions,
          .cell-booking,
          .cell-links,
          .cell-effects,
          .cell-hero {
            grid-column: 1 / -1;
            grid-row: auto;
          }

          .colors-grid { grid-template-columns: repeat(2, 1fr); }

          .typo-row {
            grid-template-columns: 1fr;
            gap: 4px;
            padding: 12px 0;
          }
          .typo-name, .typo-spec { display: none; }

        }
      `}</style>

      {/* ── Header ─────────────────────────────────────────────────────────── */}
      <header className="pt-32 pb-10 px-4 sm:px-6 max-w-7xl mx-auto">
        <div className="flex items-baseline gap-3 flex-wrap">
          <h1 className="page-title">
            Design System
          </h1>
          <span className="text-accent border border-accent/30" style={{ fontFamily: 'var(--font-sans)', fontSize: '11px', fontWeight: 500, letterSpacing: '0.1em', textTransform: 'uppercase', borderRadius: '999px', padding: '3px 10px', whiteSpace: 'nowrap' }}>
            internal use only
          </span>
        </div>
        <p style={{ fontFamily: 'var(--font-sans)', fontSize: '13px', color: 'var(--muted)', marginTop: '8px' }}>
          Margaux Francillard · Portfolio v1.0
        </p>
      </header>

      {/* ── Bento grid ─────────────────────────────────────────────────────── */}
      <div ref={gridRef} className="px-4 sm:px-6 pb-32 max-w-7xl mx-auto">
        <div
          className="bento-grid"
          style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: '12px' }}
        >

          {/* ── COLORS: 8×2 ─────────────────────────────────────────────── */}
          <div className="bento-cell cell-colors" style={CELL_BASE}>
            <CellLabel>Core</CellLabel>
            <CellTitle>Colors</CellTitle>
            <div className="colors-grid">
              {COLORS.map(({ token, css, group, swatch, isBorder }) => (
                <div key={token}>
                  {/* swatch uses the Tailwind token class → always accurate + theme-aware.
                      border-[3px]: thicker than border-2 so the border token reads as a colour */}
                  <div
                    className={isBorder ? `border-[3px] ${swatch}` : `border border-border ${swatch}`}
                    style={{ height: '60px', borderRadius: '8px', marginBottom: '8px' }}
                  />
                  <p style={{ ...MONO, color: 'var(--text)', fontSize: '10px', marginBottom: '2px', lineHeight: 1.4 }}>{group}/{token}</p>
                  <p style={{ ...MONO, fontSize: '9px' }}>{css}</p>
                </div>
              ))}
            </div>
          </div>

          {/* ── SPACING: 4×2 ────────────────────────────────────────────── */}
          <div className="bento-cell cell-spacing" style={CELL_BASE}>
            <CellLabel>Core</CellLabel>
            <CellTitle>Spacing</CellTitle>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '9px' }}>
              {SPACING_VALUES.map((s) => (
                <div key={s} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <div style={{ width: `${s}px`, height: '7px', background: 'var(--accent)', borderRadius: '2px', flexShrink: 0 }} />
                  <p style={{ ...MONO, fontSize: '10px' }}>{s}px</p>
                </div>
              ))}
            </div>
            <p style={{ ...MONO, marginTop: '20px' }}>.page-column · 1152px + 24px sides</p>
          </div>

          {/* ── TYPOGRAPHY: 12×2 ────────────────────────────────────────── */}
          <div className="bento-cell cell-typography" style={CELL_BASE}>
            <CellLabel>Core</CellLabel>
            <CellTitle>Typography</CellTitle>
            <div className="divide-y divide-border/30">
              {typeRows.map(({ name, spec, text, className }) => (
                <div key={name} className="typo-row">
                  <p className="typo-name" style={{ ...MONO, color: 'var(--muted)' }}>{name}</p>
                  <p className="typo-spec" style={MONO}>{spec}</p>
                  <p className={className}>{text}</p>
                </div>
              ))}
            </div>
          </div>

          {/* ── BUTTONS: 4×2 ────────────────────────────────────────────── */}
          <div className="bento-cell cell-buttons" style={CELL_BASE}>
            <CellLabel>Components</CellLabel>
            <CellTitle>Buttons</CellTitle>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              <div>
                <Link href="/projects" className="btn-primary">{t.viewProjects}</Link>
                <p style={{ ...MONO, marginTop: '8px' }}>btn-primary · hover or focus: .select-frame</p>
              </div>
              <div>
                <Link href="/projects" className="btn-ghost">{t.viewProjects}</Link>
                <p style={{ ...MONO, marginTop: '8px' }}>btn-ghost · border, same frame</p>
              </div>
              <div>
                <span className="select-frame inline-block text-sm font-medium text-accent">{t.viewCase}</span>
                <p style={{ ...MONO, marginTop: '8px' }}>card CTA · framed when its card is hovered</p>
              </div>
            </div>
          </div>

          {/* ── TAGS: 4×2 ───────────────────────────────────────────────── */}
          <div className="bento-cell cell-tags" style={CELL_BASE}>
            <CellLabel>Components</CellLabel>
            <CellTitle>Tags / Chips</CellTitle>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '10px' }}>
              {tags.map((tag) => <span key={tag} className="tag">{tag}</span>)}
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', alignItems: 'center' }}>
              {tags.slice(0, 2).map((tag) => (
                <span key={tag} className="tag border-accent/50 text-accent">{tag}</span>
              ))}
              <span style={{ ...MONO, fontSize: '10px' }}>active</span>
            </div>
          </div>

          {/* ── RADIUS: 4×2 ─────────────────────────────────────────────── */}
          <div className="bento-cell cell-radius" style={CELL_BASE}>
            <CellLabel>Core</CellLabel>
            <CellTitle>Radius</CellTitle>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {RADII.map(({ name, value, note }) => (
                <div key={name} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div
                    className="bg-surface/50 border border-accent/40"
                    style={{ width: '40px', height: '40px', flexShrink: 0, borderRadius: value }}
                  />
                  <div>
                    <p style={{ ...MONO, color: 'var(--text)', fontSize: '11px', marginBottom: '2px' }}>{name} · {value}</p>
                    <p style={{ ...MONO, fontSize: '10px' }}>{note}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ── CARDS: 6×3 ──────────────────────────────────────────────── */}
          <div className="bento-cell cell-cards" style={CELL_BASE}>
            <CellLabel>Components</CellLabel>
            <CellTitle>Cards</CellTitle>
            <p style={{ fontSize: '11px', color: 'var(--muted)', fontFamily: 'var(--font-sans)', marginBottom: '20px', lineHeight: 1.5 }}>
              Hover to preview: reed overlay, 3D tilt, accent border and title
            </p>
            <LiveCard
              tags={cardTags}
              title={featured?.title ?? ''}
              description={featured?.description ?? ''}
              cta={t.viewCase}
            />
          </div>

          {/* ── DECISION CARDS: 12×1 ────────────────────────────────────── */}
          <div className="bento-cell cell-decisions" style={CELL_BASE}>
            <CellLabel>Components</CellLabel>
            <CellTitle>Decision cards</CellTitle>
            {featured && <DecisionCards title={t.caseStudy.decisions} decisions={featured.decisions} />}
          </div>

          {/* ── BOOKING BLOCK: 6×1 ──────────────────────────────────────── */}
          <div className="bento-cell cell-booking" style={CELL_BASE}>
            <CellLabel>Components</CellLabel>
            <CellTitle>Booking block</CellTitle>
            <BookingBlock withPricing />
            <p style={{ ...MONO, marginTop: '12px' }}>end of case studies · without the pricing link: guides</p>
          </div>

          {/* ── CASE STUDY LINKS: 6×1 ───────────────────────────────────── */}
          <div className="bento-cell cell-links" style={CELL_BASE}>
            <CellLabel>Components</CellLabel>
            <CellTitle>Case study links</CellTitle>
            {featured && <CaseStudyLinks label={t.goFurther} slugs={[featured.slug]} />}
            <p style={{ ...MONO, marginTop: '12px' }}>with a label: Pricing · without: About timeline</p>
          </div>

          {/* ── NAVIGATION: 6×3 ─────────────────────────────────────────── */}
          <div className="bento-cell cell-nav" style={CELL_BASE}>
            <CellLabel>Components</CellLabel>
            <CellTitle>Navigation</CellTitle>

            <GlassSpecimens />

            {/* Link states */}
            <p style={{ ...MONO, marginBottom: '12px' }}>Link states</p>
            <div style={{ display: 'flex', gap: '12px', marginBottom: '24px', flexWrap: 'wrap' }}>
              {[
                { label: 'Default', color: 'var(--muted)',  bg: '' },
                { label: 'Hover',   color: 'var(--text)',   bg: 'bg-surface/60' },
                { label: 'Active',  color: 'var(--text)',   bg: 'bg-surface' },
              ].map(({ label, color, bg }) => (
                <div key={label}>
                  <div className={bg || undefined} style={{ padding: '5px 12px', borderRadius: '999px', marginBottom: '6px', display: 'inline-block' }}>
                    <span style={{ fontSize: '13px', color, fontFamily: 'var(--font-sans)' }}>{t.nav.home}</span>
                  </div>
                  <p style={MONO}>{label}</p>
                </div>
              ))}
            </div>

            {/* Icon states */}
            <p style={{ ...MONO, marginBottom: '12px' }}>Icon controls</p>
            <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
              {[
                { label: 'Default', color: 'var(--muted)' },
                { label: 'Hover',   color: 'var(--accent)' },
              ].map(({ label, color }) => (
                <div key={label}>
                  <div className="bg-surface/30" style={{ padding: '6px', borderRadius: '50%', marginBottom: '6px', display: 'inline-flex', color }}>
                    <ColorSwatchIcon size={14} />
                  </div>
                  <p style={MONO}>{label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* ── EFFECTS: 12×1 ───────────────────────────────────────────── */}
          <div className="bento-cell cell-effects" style={CELL_BASE}>
            <CellLabel>Core</CellLabel>
            <CellTitle>Effects</CellTitle>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div>
                <div className="page-header-bg h-28 rounded-lg border border-border" />
                <p style={{ ...MONO, marginTop: '8px' }}>.page-header-bg · accent-dim glow + reed stripes · PageHeader: Projects, Guides, Pricing</p>
              </div>
              <div>
                <div className="relative h-28 rounded-lg border border-border overflow-hidden">
                  <div className="glow-accent absolute -top-16 -left-16 w-48 h-48 rounded-full" />
                </div>
                <p style={{ ...MONO, marginTop: '8px' }}>.glow-accent · radial accent 12% · About CTA</p>
              </div>
            </div>
          </div>

          {/* ── HERO: 12×1 ──────────────────────────────────────────────── */}
          <div className="bento-cell cell-hero" style={CELL_BASE}>
            <CellLabel>Components</CellLabel>
            <CellTitle>Hero</CellTitle>
            <HeroSpecimens />
          </div>

        </div>
      </div>
    </div>
  )
}
