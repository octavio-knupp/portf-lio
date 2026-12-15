import type { Messages } from '../i18n/content'
import { contact } from './contact'

export const getProjectCopy = (t: Messages['projects']) => ({
  title: t.title,
  previewUnavailable: t.preview,
  technologies: t.technologies,
  demo: t.demo,
  code: t.code,
  github: t.github,
})

export type Project = {
  id: string
  name: string
  description?: string
  technologies?: string[]
  image?: {
    src: string
    alt: string
    width: number
    height: number
  }
  demoUrl?: string
  codeUrl?: string
}

export const githubProjectsUrl = contact.github + '?tab=repositories'

export const getProjects = (t: Messages['projects']): Project[] => [
  {
    id: 'barbearia-vintage',
    name: 'Barbearia Vintage',
    description: t.barber,
    technologies: ['Next.js', 'React', 'TypeScript', 'CSS'],
    image: {
      src: import.meta.env.BASE_URL + 'projects/barbearia-vintage.webp',
      alt: t.barberAlt,
      width: 1034,
      height: 557,
    },
    demoUrl: import.meta.env.BASE_URL + 'demos/barbearia-vintage/',
    codeUrl: import.meta.env.BASE_URL + 'demos/barbearia-vintage/codigo.html',
  },
  {
    id: 'lucio-gesso',
    name: 'Lucio Gesso',
    description: t.plaster,
    technologies: ['HTML', 'CSS', 'JavaScript'],
    image: {
      src: import.meta.env.BASE_URL + 'demos/lucio-gesso/previa.webp',
      alt: t.plasterAlt,
      width: 1034,
      height: 557,
    },
    demoUrl: import.meta.env.BASE_URL + 'demos/lucio-gesso/index.html',
    codeUrl: import.meta.env.BASE_URL + 'demos/lucio-gesso/codigo.html',
  },
  {
    id: 'next-pay',
    name: 'Next Pay',
    description: t.nextPay,
    technologies: ['Python', 'Django', 'HTML', 'CSS', 'JavaScript', 'Stripe'],
    image: {
      src: import.meta.env.BASE_URL + 'projects/next-pay.webp',
      alt: t.nextPayAlt,
      width: 1034,
      height: 557,
    },
    demoUrl: 'https://octavionextpay.pythonanywhere.com/',
    codeUrl: 'https://github.com/octavio-knupp/Gestao-De-Assinaturas',
  },
]
