import type { Messages } from '../i18n/content'

export const getAchievementCopy = (t: Messages['achievements']) => ({
  nav: t.nav,
  title: t.title,
})

export type Achievement = {
  id: string
  placement?: string
  title: string
  year: number
  event: string
  organization: string
  type: string
  description?: string
  photos?: { src: string; alt: string }[]
  documents?: { href: string; label: string }[]
}

export const getAchievements = (t: Messages['achievements']): Achievement[] => [
  {
    id: 'conecta-gps-2026',
    placement: t.placement,
    title: 'Projeto Destaque',
    year: 2026,
    event: 'Conecta GPS',
    organization: 'Grupo GPS',
    type: t.type,
  },
]
