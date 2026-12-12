export const contact: {
  email?: string
  linkedin?: string
  github: string
  resume?: string
} = {
  email: 'octavioknupp882@gmail.com',
  linkedin: 'https://www.linkedin.com/in/octavio-knupp',
  github: 'https://github.com/octavio-knupp',
}

export const anchors = {
  home: '#inicio',
  about: '#sobre',
  technologies: '#tecnologias',
  experience: '#experiencia',
  projects: '#projetos',
  contact: '#contato',
} as const

export const contactChannels = [
  { id: 'email', label: 'E-mail', href: contact.email ? 'mailto:' + contact.email : undefined },
  { id: 'linkedin', label: 'LinkedIn', href: contact.linkedin },
  { id: 'github', label: 'GitHub', href: contact.github },
] as const
