import { publicProfiles } from './publicProfiles'

export const contact: {
  email?: string
  linkedin?: string
  github: string
} = {
  email: 'octavioknupp882@gmail.com',
  ...publicProfiles,
}

export const anchors = {
  home: '#inicio',
  about: '#sobre',
  technologies: '#tecnologias',
  experience: '#experiencia',
  education: '#formacao',
  certifications: '#cursos',
  achievements: '#conquistas',
  projects: '#projetos',
  contact: '#contato',
} as const

export const getContactChannels = (emailLabel: string) => [
  { id: 'email', label: emailLabel, href: contact.email ? 'mailto:' + contact.email : undefined },
  { id: 'linkedin', label: 'LinkedIn', href: contact.linkedin },
  { id: 'github', label: 'GitHub', href: contact.github },
] as const
