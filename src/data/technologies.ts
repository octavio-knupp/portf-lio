import type { Messages } from '../i18n/content'

export const getTechnologyCopy = (t: Messages['technologies']) => ({
  title: t.title,
  intro: t.intro,
})

type Technology = {
  name: string
  context?: 'work' | 'academic' | 'projects' | 'portfolio' | 'course'
  primary?: boolean
} & (
  | { iconFile: string }
  | { iconPath: string }
)

type TechnologyGroup = {
  title: string
  items: Technology[]
  learning?: boolean
}

export const getTechnologyGroups = (t: Messages['technologies']): TechnologyGroup[] => [
  {
    title: t.languages,
    items: [
      { name: 'Python', iconFile: 'python.svg', context: 'work', primary: true },
      { name: 'Java', iconFile: 'java.svg', context: 'academic' },
      { name: 'PHP', iconFile: 'php.svg', context: 'academic' },
      { name: 'JavaScript', iconFile: 'javascript.svg', context: 'projects' },
      { name: 'TypeScript', iconFile: 'typescript.svg', context: 'projects' },
    ],
  },
  {
    title: t.web,
    items: [
      { name: 'Django', iconFile: 'django.svg', context: 'projects' },
      { name: 'React', iconFile: 'react.svg', context: 'projects' },
      { name: 'Next.js', iconFile: 'nextjs.svg', context: 'projects' },
      { name: 'HTML', iconFile: 'html5.svg', context: 'projects' },
      { name: 'CSS', iconFile: 'css3.svg', context: 'projects' },
    ],
  },
  {
    title: t.tools,
    items: [
      { name: 'SQL', iconPath: 'M3 6a9 3 0 1 0 18 0 9 3 0 1 0-18 0v12a9 3 0 0 0 18 0V6M3 12a9 3 0 0 0 18 0', context: 'work' },
      { name: 'NoSQL', iconPath: 'm12 3 10 5-10 5L2 8zM2 12l10 5 10-5M2 16l10 5 10-5', context: 'academic' },
      { name: 'Git', iconFile: 'git.svg', context: 'course' },
      { name: 'GitHub', iconFile: 'github.svg', context: 'course' },
      { name: 'Vite', iconFile: 'vitejs.svg', context: 'portfolio' },
    ],
  },
  {
    title: t.automation,
    items: [
      { name: 'RPA', iconPath: 'M4 7h14m-3-3 3 3-3 3M20 17H6m3-3-3 3 3 3', context: 'work' },
      { name: 'Selenium', iconFile: 'selenium.svg', context: 'work' },
      { name: t.integration, iconPath: 'm8 6-6 6 6 6m8-12 6 6-6 6m-3-14-2 16', context: 'work' },
    ],
  },
  {
    title: t.learning,
    learning: true,
    items: [
      { name: 'C#', iconFile: 'csharp.svg' },
      { name: '.NET', iconFile: 'dotnet.svg' },
    ],
  },
]
