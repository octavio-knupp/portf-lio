import type { Messages } from '../i18n/content'

export const getExperienceTitle = (t: Messages['experiences']) => t.title

export type ProfessionalExperience = {
  id: string
  company: string
  role: string
  employmentType: string
  period: string
  location: string
  workMode: string
  responsibilities: string[]
  project?: {
    title: string
    summary: string
    details: { title: string; text: string }[]
  }
}

export const getExperiences = (t: Messages['experiences']): ProfessionalExperience[] => [
  {
    id: 'grupo-gps',
    company: 'Grupo GPS',
    role: t.role,
    employmentType: t.contract,
    period: t.period,
    location: t.location,
    workMode: t.mode,
    responsibilities: [
      t.development,
      t.automation,
      t.data,
    ],
    project: {
      title: t.project,
      summary: t.summary,
      details: [
        {
          title: t.collection,
          text: t.validation,
        },
        {
          title: t.imports,
          text: t.recovery,
        },
        {
          title: t.reports,
          text: t.delivery,
        },
      ],
    },
  },
]
