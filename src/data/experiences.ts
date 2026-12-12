export type ProfessionalExperience = {
  id: string
  role: string
  responsibilities: string[]
  achievement?: string
  technologies: string[]
}

export const experiences: ProfessionalExperience[] = [
  {
    id: 'python-rpa',
    role: 'Desenvolvedor Python | RPA',
    responsibilities: [
      'Desenvolvimento e manutenção de robôs RPA em ambientes de produção.',
      'Automação de processos operacionais.',
      'Integração de sistemas e APIs.',
      'Processamento e manipulação de dados.',
      'Monitoramento de automações e gerenciamento de logs.',
      'Investigação e resolução de falhas nas automações.',
    ],
    achievement:
      'Implementei uma solução de recuperação automática das automações após quedas de energia, utilizando configurações de BIOS, Agendador de Tarefas do Windows, scripts BAT e OpenVPN, reduzindo a necessidade de intervenção manual na retomada dos robôs.',
    technologies: ['Python', 'RPA', 'APIs', 'BIOS', 'Agendador de Tarefas do Windows', 'BAT', 'OpenVPN'],
  },
]
