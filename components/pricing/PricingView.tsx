'use client'

import PageHeader from '@/components/layout/PageHeader'
import CaseStudyLinks from '@/components/projects/CaseStudyLinks'
import { useLang } from '@/lib/i18n'
import { BOOKING_URL } from '@/lib/links'

function CalendarIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3.5" y="5" width="17" height="15" rx="2" />
      <path d="M3.5 10h17M8 3v4M16 3v4" />
    </svg>
  )
}

function CheckIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  )
}

function ChevronDownIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M6 9l6 6 6-6" />
    </svg>
  )
}

const ICON_PATHS: Record<string, string> = {
  search: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM20 20l-4-4',
  team: 'M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 6.5M18.5 14.5a6.5 6.5 0 0 1 3 5.5',
  layout: 'M4 4h16v16H4zM4 9h16M9 9v11',
  sparkles: 'M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8zM19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z',
  chart: 'M4 20h16M7 16v-4M12 16V8M17 16v-7',
  route: 'M6 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM18 9a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM8 17h7a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h7',
}

function LineIcon({ name }: { name: string }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={ICON_PATHS[name]} />
    </svg>
  )
}

interface Offer {
  name: string
  badge: string
  featured: boolean
  price: string
  meta: string
  listLabel: string
  deliverables: string[]
  note?: string
  // Firm price: shown without "from"
  fixedPrice?: boolean
}

function OfferCard({ offer, from, unit, cta }: { offer: Offer; from: string; unit?: string; cta: string }) {
  return (
    <article
      className={`rounded-2xl bg-bg-card p-6 md:p-8 flex flex-col gap-4 ${
        offer.featured ? 'border-[1.5px] border-accent' : 'border border-border'
      }`}
    >
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-lg font-semibold text-text">{offer.name}</h3>
        {offer.featured ? (
          <span className="px-2.5 py-1 text-xs font-semibold text-bg bg-accent rounded-full">{offer.badge}</span>
        ) : (
          <span className="text-xs text-muted text-right">{offer.badge}</span>
        )}
      </div>

      <p className="flex items-center gap-2 text-sm text-muted -mt-2">
        <span className="text-ember"><CalendarIcon /></span>
        {offer.meta}
      </p>

      <div>
        <p className="flex items-baseline gap-x-2">
          {!offer.fixedPrice && <span className="text-muted text-sm">{from}</span>}
          <span className="text-4xl font-semibold tracking-tight text-text">{offer.price}</span>
          {unit && <span className="text-muted text-sm">{unit}</span>}
        </p>
        {offer.note && <p className="mt-1 text-sm text-ember">{offer.note}</p>}
      </div>

      <div>
        <p className="text-sm font-semibold text-text">{offer.listLabel}</p>
        <ul className="mt-2 flex flex-col gap-2">
          {offer.deliverables.map((item) => (
            <li key={item} className="flex items-start gap-2 text-text/80 leading-relaxed">
              <span className="text-ember shrink-0 mt-1"><CheckIcon /></span>
              {item}
            </li>
          ))}
        </ul>
      </div>

      <a
        href={BOOKING_URL}
        target="_blank"
        rel="noopener noreferrer"
        className={`${offer.featured ? 'btn-primary' : 'btn-secondary'} w-fit mt-auto`}
      >
        {cta}
      </a>
    </article>
  )
}

export default function PricingView() {
  const { t } = useLang()
  const p = t.pricing

  return (
    <div className="min-h-screen pb-20">
      <PageHeader label={p.label} title={p.title} subtitle={p.subtitle} />

      <div className="px-6 pt-8">
        <div className="max-w-6xl mx-auto">

          {/* How I work: problem, design, launch */}
          <ol className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-10">
            {p.steps.map((step) => (
              <li key={step.title} className="flex items-start gap-3 rounded-xl bg-surface px-4 py-3">
                <span className="text-ember shrink-0 mt-0.5"><LineIcon name={step.icon} /></span>
                <div>
                  <p className="text-sm text-text">{step.title}</p>
                  <p className="text-xs text-muted">{step.detail}</p>
                </div>
              </li>
            ))}
          </ol>

          {/* One-off offers: build or improve */}
          <section>
            <h2 className="section-label mb-4">{p.startLabel}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {p.starters.map((offer) => (
                <OfferCard key={offer.name} offer={offer} from={p.from} cta={t.bookCall} />
              ))}
            </div>
            <CaseStudyLinks label={t.goFurther} slugs={['vela', 'parcours-upgrade']} />
          </section>

          <section className="mt-14">
            <h2 className="section-label mb-4">{p.monthlyLabel}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {p.plans.map((plan) => (
                <OfferCard key={plan.name} offer={plan} from={p.from} unit={p.perMonth} cta={t.bookCall} />
              ))}
            </div>
          </section>

          <p className="text-sm text-muted mt-4">{p.billing} {p.vat}</p>
          <CaseStudyLinks label={t.goFurther} slugs={['trial-by-card', 'design-system']} />

          {/* Add-ons */}
          <section className="mt-14">
            <h2 className="section-label mb-2">{p.optionsLabel}</h2>
            <ul>
              {p.options.map((option) => (
                <li key={option.name} className="flex items-center gap-4 py-3 border-t border-border">
                  <span className="text-ember shrink-0"><LineIcon name={option.icon} /></span>
                  <p className="flex-1 min-w-0 text-text">
                    {option.name}
                    {option.includedIn && <span className="text-sm text-muted"> · {option.includedIn}</span>}
                  </p>
                  <p className="text-text font-semibold whitespace-nowrap">{option.price}</p>
                </li>
              ))}
            </ul>
          </section>

          {/* FAQ */}
          <section className="mt-14">
            <h2 className="section-label mb-2">{p.faqLabel}</h2>
            <div>
              {p.faq.map((item) => (
                <details key={item.question} className="group border-t border-border">
                  <summary className="flex items-center justify-between gap-4 py-4 cursor-pointer list-none text-text [&::-webkit-details-marker]:hidden">
                    {item.question}
                    <span className="text-muted shrink-0 transition-transform group-open:rotate-180"><ChevronDownIcon /></span>
                  </summary>
                  <p className="pb-4 -mt-1 text-muted leading-relaxed max-w-2xl">{item.answer}</p>
                </details>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}
