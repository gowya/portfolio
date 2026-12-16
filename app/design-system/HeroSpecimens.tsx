'use client'

import HeroChat from '@/components/home/HeroChat'
import SelectionFrame from '@/components/ui/SelectionFrame'
import { useLang } from '@/lib/i18n'

// The real hero components, so the specimens can never drift from production
export default function HeroSpecimens() {
  const { t } = useLang()

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      <div>
        <p className="font-serif text-5xl text-text">
          <SelectionFrame>{t.hero.name}</SelectionFrame>
        </p>
        <p className="mt-4 text-sm text-muted">SelectionFrame · accent border · accent 15%</p>
      </div>
      <div className="md:col-span-2">
        <HeroChat />
        <p className="mt-4 text-sm text-muted">HeroChat · bg-card · shadow-glow · rounded-2xl</p>
      </div>
    </div>
  )
}
