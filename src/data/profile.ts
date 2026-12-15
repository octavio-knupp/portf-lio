import type { Messages } from '../i18n/content'

export const getProfile = (t: Messages['profile']) => ({
  hero: {
    role: t.role,
    description: t.description,
  },
  about: {
    title: t.title,
    introduction: t.introduction,
    work: t.work,
    practice: t.practice,
    highlights: {
      automation: {
        title: t.automation,
        text: t.focus,
      },
      recognition: {
        title: 'Conecta GPS',
        text: t.recognition,
      },
      learning: {
        title: t.learning,
        text: t.interests,
      },
    },
  },
})
