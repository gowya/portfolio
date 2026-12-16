// Display order of the case studies: the order of this array is the order on the site.
import type { LocalizedProject } from '../types'
import { vela } from './vela'
import { refonteAppLovable } from './refonte-app-lovable'
import { trialByCard } from './trial-by-card'
import { vivement } from './vivement'
import { parcoursUpgrade } from './parcours-upgrade'
import { designSystem } from './design-system'
import { infiniteLogin } from './infinite-login'

export const PROJECTS_ORDERED: LocalizedProject[] = [
  vela,
  infiniteLogin,
  refonteAppLovable,
  trialByCard,
  vivement,
  parcoursUpgrade,
  designSystem,
]
