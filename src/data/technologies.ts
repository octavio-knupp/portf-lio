type Technology = {
  name: string
} & (
  | { iconFile: string }
  | { iconPath: string }
)

export const technologyGroups: {
  title: string
  featured?: boolean
  items: Technology[]
}[] = [
  {
    title: 'Áreas de foco',
    featured: true,
    items: [
      { name: 'Python', iconFile: 'python.svg' },
      { name: 'Backend e integração de sistemas', iconPath: 'm8 6-6 6 6 6m8-12 6 6-6 6m-3-14-2 16' },
      { name: 'Automação de processos (RPA)', iconPath: 'M4 7h14m-3-3 3 3-3 3M20 17H6m3-3-3 3 3 3' },
    ],
  },
  {
    title: 'Vivência acadêmica',
    items: [
      { name: 'C#', iconFile: 'csharp.svg' },
      { name: 'PHP', iconFile: 'php.svg' },
      { name: 'Java', iconFile: 'java.svg' },
      { name: 'JavaScript', iconFile: 'javascript.svg' },
    ],
  },
  {
    title: 'Ferramentas deste portfólio',
    items: [
      { name: 'React', iconFile: 'react.svg' },
      { name: 'TypeScript', iconFile: 'typescript.svg' },
      { name: 'Vite', iconFile: 'vitejs.svg' },
      { name: 'CSS', iconFile: 'css3.svg' },
    ],
  },
]
