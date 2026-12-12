import { contact } from './contact'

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

export const projects: Project[] = [
  {
    id: 'barbearia-vintage',
    name: 'Barbearia Vintage',
    description: 'Site responsivo de barbearia com catálogo de serviços e formulário demonstrativo de solicitação de horários pelo WhatsApp.',
    technologies: ['Next.js', 'React', 'TypeScript', 'CSS'],
    image: {
      src: import.meta.env.BASE_URL + 'projects/barbearia-vintage.webp',
      alt: 'Página inicial da demonstração da Barbearia Vintage',
      width: 1034,
      height: 557,
    },
    demoUrl: import.meta.env.BASE_URL + 'demos/barbearia-vintage/',
    codeUrl: import.meta.env.BASE_URL + 'demos/barbearia-vintage/codigo.html',
  },
  {
    id: 'lucio-gesso',
    name: 'Lucio Gesso',
    description: 'Site institucional de serviços de gesso e drywall, com galeria de trabalhos e solicitação de orçamento pelo WhatsApp.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    image: {
      src: import.meta.env.BASE_URL + 'demos/lucio-gesso/previa.webp',
      alt: 'Página inicial da Lucio Gesso com apresentação dos serviços de gesso e drywall',
      width: 1034,
      height: 557,
    },
    demoUrl: import.meta.env.BASE_URL + 'demos/lucio-gesso/index.html',
    codeUrl: import.meta.env.BASE_URL + 'demos/lucio-gesso/codigo.html',
  },
  {
    id: 'next-pay',
    name: 'Next Pay',
    description: 'Aplicação acadêmica desenvolvida em equipe para gerenciar clientes, mensalidades e vencimentos, com checkout de planos e lembretes pelo WhatsApp.',
    technologies: ['Python', 'Django', 'HTML', 'CSS', 'JavaScript', 'Stripe'],
    image: {
      src: import.meta.env.BASE_URL + 'projects/next-pay.webp',
      alt: 'Tela de login da aplicação Next Pay',
      width: 1034,
      height: 557,
    },
    codeUrl: 'https://github.com/octavio-knupp/Gestao-De-Assinaturas',
  },
]
