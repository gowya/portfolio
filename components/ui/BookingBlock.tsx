'use client'

import Link from 'next/link'
import { useLang } from '@/lib/i18n'
import { BOOKING_URL } from '@/lib/links'

// Closing block of guides and case studies. Guides already link to the pricing page
// in their own list, so the pricing link is optional.
export default function BookingBlock({ withPricing = false }: { withPricing?: boolean }) {
  const { t } = useLang()

  return (
    <section className="bg-bg-card border border-border rounded-2xl p-8">
      <h2 className="font-display font-bold text-2xl text-text mb-6">{t.bookingTitle}</h2>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
        <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="btn-primary">
          {t.bookCall}
        </a>
        {withPricing && (
          <Link href="/pricing" className="text-text underline underline-offset-4 hover:text-accent transition-colors">
            {t.viewPricing}
          </Link>
        )}
      </div>
    </section>
  )
}
