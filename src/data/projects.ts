export type Project = {
    id: string
    name: string
    description: string
    technologies: string[]
    image: {
        src: string
        alt: string
    }
    demoUrl: string
    codeUrl: string
}

export const projects: Project[] = []