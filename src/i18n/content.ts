import { getContactChannels } from '../data/contact'
import { getProfile } from '../data/profile'
import { getTechnologyCopy, getTechnologyGroups } from '../data/technologies'
import { getExperienceTitle, getExperiences } from '../data/experiences'
import { getEducation } from '../data/education'
import { getCertificationCopy, getCertifications } from '../data/certifications'
import { getAchievementCopy, getAchievements } from '../data/achievements'
import { getProjectCopy, getProjects } from '../data/projects'
import pt from './pt-BR.json'
import en from './en-US.json'

export type Messages = typeof pt
export const locales = ['pt-BR', 'en-US'] as const
export type Locale = typeof locales[number]

function createContent(messages: Messages, locale: Locale) {
  return {
    locale,
    ui: messages.ui,
    contactChannels: getContactChannels(messages.ui.email),
    hours: new Intl.NumberFormat(locale, { style: 'unit', unit: 'hour', unitDisplay: 'short' }),
    profile: getProfile(messages.profile),
    technologyCopy: getTechnologyCopy(messages.technologies),
    technologyGroups: getTechnologyGroups(messages.technologies),
    experienceTitle: getExperienceTitle(messages.experiences),
    experiences: getExperiences(messages.experiences),
    education: getEducation(messages.education),
    certificationCopy: getCertificationCopy(messages.certifications),
    certifications: getCertifications(messages.certifications),
    achievementCopy: getAchievementCopy(messages.achievements),
    achievements: getAchievements(messages.achievements),
    projectCopy: getProjectCopy(messages.projects),
    projects: getProjects(messages.projects),
  }
}

export const content = {
  'pt-BR': createContent(pt, 'pt-BR'),
  'en-US': createContent(en, 'en-US'),
}
