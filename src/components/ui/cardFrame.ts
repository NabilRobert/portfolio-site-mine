import { finishedStatuses } from '@/content/constants'
import type { Project, Stage } from '@/content'

// A project card's frame, like a collectible card's rarity: gold for the work
// to start with, silver for the rest of the finished work, bronze for what is
// still being built or only planned. The home page picks it by stage; the
// project list, which groups by kind, picks it from the project itself.

export type CardTone = 'gold' | 'silver' | 'bronze'

/** Tailwind classes for the frame's metallic gradient. */
export const frameClasses: Record<CardTone, string> = {
  gold: 'from-gold-light via-gold to-gold-ink',
  silver: 'from-parchment via-silver to-slate',
  bronze: 'from-mist via-bronze to-gold-ink',
}

const toneByStage: Record<Stage, CardTone> = { start: 'gold', finished: 'silver', progress: 'bronze' }

export function toneForStage(stage: Stage): CardTone {
  return toneByStage[stage]
}

export function toneForProject(project: Project): CardTone {
  if (project.featured) return 'gold'
  return finishedStatuses.includes(project.status) ? 'silver' : 'bronze'
}
