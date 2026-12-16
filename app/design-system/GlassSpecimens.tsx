'use client'

import Image from 'next/image'
import ColorSwatchIcon from '@/components/ui/ColorSwatchIcon'
import { useLang } from '@/lib/i18n'

const SPECIMENS = [
  { tone: 'light', image: '/projects/vivement/cover.webp', note: 'Light content behind: light glass, dark text' },
  { tone: 'dark', image: null, note: 'Dark content behind: dark glass, light text' },
] as const

// Same .glass class as the nav bar, over the two kinds of content it can meet
export default function GlassSpecimens() {
  const { t } = useLang()

  return (
    <div className="grid gap-5 mb-7">
      {SPECIMENS.map(({ tone, image, note }) => (
        <div key={tone}>
          <div data-theme={tone} className="relative overflow-hidden rounded-xl border border-border bg-bg pb-8">
            {image && <Image src={image} alt="" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />}
            <div className="glass relative flex items-center justify-between gap-2 border-b px-4 py-2.5 text-sm">
              <span className="font-bold tracking-tight">MF</span>
              <div className="hidden sm:flex items-center gap-1">
                <span className="rounded-full bg-surface px-3 py-1 font-medium">{t.nav.home}</span>
                <span className="px-3 py-1 text-muted">{t.nav.work}</span>
              </div>
              <span className="text-muted">
                <ColorSwatchIcon size={14} />
              </span>
            </div>
          </div>
          <p className="mt-2 font-mono text-xs text-muted">{note}</p>
        </div>
      ))}
      <p className="font-mono text-xs text-muted">glass · tint 70% · blur 20px · text 4.5:1 minimum over any image</p>
    </div>
  )
}
