import type { Resource } from '@/payload-types'

type ResourceType = { type: Resource['type']; label: string }

// TODO: refactor

/** The address of each resource type below a subject, for example /class-10/science/past-papers. */
export const resourceTypes: Record<string, ResourceType | undefined> = {
  syllabus: { type: 'syllabus', label: 'Syllabus' },
  'past-papers': { type: 'past_paper', label: 'Past papers' },
  'specification-grid': { type: 'spec_grid', label: 'Specification grid' },
  'model-questions': { type: 'model_questions', label: 'Model questions' },
  textbook: { type: 'textbook', label: 'Textbook' },
}
