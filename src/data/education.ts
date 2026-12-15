import type { Messages } from '../i18n/content'

export const getEducation = (t: Messages['education']) => ({
  navLabel: t.nav,
  title: t.title,
  institution: 'UniBrasil Centro Universitário',
  degree: t.degree,
  status: t.status,
  start: { date: '2025-02', label: t.start },
  expectedEnd: { date: '2028-12', label: t.end },
  subjectsTitle: t.subjects,
  subjects: [
    t.engineering,
    t.oop,
    t.solid,
    t.web,
    t.logic,
    t.databases,
    t.systems,
    t.patterns,
    t.data,
    t.statistics,
  ],
})
