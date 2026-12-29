import projectData from '@/data/projects.json'

export interface ProjectMedia {
  src: string
  original: string
  width: number
  height: number
  alt: string
  caption: string
}

export interface Project {
  id: number
  slug: string
  name: string
  title: string
  description: string
  notes: string
  location: string
  categories: string[]
  tech_stack: string[]
  website?: string
  preview?: boolean
  detailPath: string
  role?: string
  cover: ProjectMedia
  gallery?: ProjectMedia[]
  galleryNote?: string
}

// Shared by the homepage, collection, navigation, and project pages.
// Media and live destinations have one source of truth in projects.json.
export const workProjects: Project[] = projectData
export const featuredProjects = workProjects.slice(0, 3)

export const unavailableLinkLabel = 'Private application'

export function getProjectDetailHref(project: Project): string {
  return project.detailPath
}
