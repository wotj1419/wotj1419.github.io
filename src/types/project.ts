import type { TechnologyName } from '../data/assets'

export type ProjectId = 'itda' | 'almang' | 'anvi'
export type SelectProject = (id: ProjectId, trigger: HTMLButtonElement) => void
export type Project = {
  id: ProjectId
  title: string
  badge: string
  period: string
  subtitle: string
  award?: string
  description: string
  heroImage: string
  imageWidth: number
  imageHeight: number
  highlight?: string
  team: string
  role: string
  work: string
  intro: string
  technologies: TechnologyName[]
  retrospective: string
}

export type TechReason = { name: string; reason: string }
export type CaseStudy = { title?: string; problem: string; solution: string }

// CameraX is shown as text only in the ANVI stack.
export type DetailTechnology = TechnologyName | 'CameraX'
