// Display order of the guides: the order of this array is the order on the site.
import type { Guide, Lang, LocalizedGuide } from '../types'
import { typeset } from '../typography'
import { mvpSaasEcrans } from './mvp-saas-ecrans'
import { ameliorerDesignLovable } from './ameliorer-design-app-lovable'
import { modaleUpgradeQuota } from './modale-upgrade-saas-quota'

const GUIDES: LocalizedGuide[] = [mvpSaasEcrans, ameliorerDesignLovable, modaleUpgradeQuota]

const GUIDES_BY_LANG: Record<Lang, Guide[]> = {
  fr: GUIDES.map((guide) => typeset(guide.fr, 'fr')),
  en: GUIDES.map((guide) => typeset(guide.en, 'en')),
}

export function getAllGuides(lang: Lang = 'fr'): Guide[] {
  return GUIDES_BY_LANG[lang]
}

export function getGuideBySlug(slug: string, lang: Lang = 'fr'): Guide | undefined {
  return getAllGuides(lang).find((guide) => guide.slug === slug)
}

export function getAllGuideSlugs(): string[] {
  return GUIDES.map((guide) => guide.fr.slug)
}
