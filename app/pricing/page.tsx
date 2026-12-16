import type { Metadata } from 'next'
import PricingView from '@/components/pricing/PricingView'
import { PRICING_JSON_LD } from '@/lib/structured-data'

export const metadata: Metadata = {
  title: 'Tarifs : design de MVP, audit UX et Product Designer',
  description:
    'Le design de votre MVP dès 2 199 €, un diagnostic de votre SaaS à 890 €, ou une Product Designer dans votre équipe dès 3 590 € par mois.',
  alternates: { canonical: '/pricing' },
}

export default function PricingPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(PRICING_JSON_LD) }} />
      <PricingView />
    </>
  )
}
