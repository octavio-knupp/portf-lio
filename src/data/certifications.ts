import type { Messages } from '../i18n/content'

export const getCertificationCopy = (t: Messages['certifications']) => ({
  nav: t.nav,
  title: t.title,
  totals: {
    courses: t.courses,
    volunteering: t.volunteerHours,
    completed: t.completedHours,
    ongoing: t.ongoingHours,
  },
  status: { completed: t.completed, ongoing: t.ongoing },
  volunteer: t.volunteer,
  featured: t.featured,
  organizer: t.organizer,
  lessons: t.lessons,
  topics: t.topics,
  credential: t.credential,
  certificate: t.certificate,
})

export type Certification = {
  id: string
  title: string
  issuer: string
  hours: number
  description: string
  featured?: boolean
} & (
  | { kind: 'course'; lessons?: number; topics: string[] }
  | { kind: 'volunteering'; organizer: string }
) & (
  | { status: 'completed'; period: string; credential?: string; certificateUrl?: string }
  | { status: 'ongoing' }
)

export const getCertifications = (t: Messages['certifications']): Certification[] => [
  {
    id: 'python-3',
    kind: 'course',
    featured: true,
    title: t.python,
    issuer: 'Udemy',
    hours: 141.5,
    lessons: 751,
    period: t.pythonDate,
    status: 'completed',
    credential: 'UC-fde2a5a4-1b2d-4c92-8941-6beda041ace7',
    description: t.pythonDescription,
    topics: [
      'Python', 'Django', 'Selenium', 'PySide6', 'SQL', 'MySQL', 'SQLite', 'MariaDB',
      t.oop, 'TDD', 'Pytest', 'Unittest', t.patterns, 'Regex', 'Web scraping',
      'Linux', 'Google Cloud Platform', t.html,
    ],
  },
  {
    id: 'summit-2026',
    kind: 'volunteering',
    title: 'Data Science Summit Brasil 2026',
    issuer: 'Data Science Summit Brasil',
    organizer: 'Instituto de Engenharia do Paraná (IEP)',
    hours: 24,
    period: t.summitDate,
    status: 'completed',
    credential: 'Y326A-9N5WW',
    description: t.summitDescription,
  },
  {
    id: 'git-github',
    kind: 'course',
    title: t.git,
    issuer: 'DIO',
    hours: 3,
    period: t.gitDate,
    status: 'completed',
    credential: 'PLDQULWH',
    description: t.gitDescription,
    topics: ['Git', 'GitHub', t.versioning],
  },
  {
    id: 'csharp-dotnet',
    kind: 'course',
    title: t.csharp,
    issuer: 'Udemy',
    hours: 52,
    lessons: 309,
    status: 'ongoing',
    description: t.csharpDescription,
    topics: [
      'C#', '.NET', 'LINQ', t.oop, t.collections, 'Delegates', t.lambda,
      t.async, 'LLMs', 'Embeddings', 'Tool Calling', 'RAG', 'MCP',
      t.agents, t.outputs,
    ],
  },
]

export function summarizeHours(entries: Certification[]) {
  let courses = 0
  let volunteering = 0
  let ongoing = 0
  for (const entry of entries) {
    if (entry.status === 'ongoing') ongoing += entry.hours
    else if (entry.kind === 'volunteering') volunteering += entry.hours
    else courses += entry.hours
  }
  return { courses, volunteering, completed: courses + volunteering, ongoing }
}
