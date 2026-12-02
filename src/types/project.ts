export interface ProjectMetric {
  readonly label: string
  readonly value: string
}

export interface Project {
  readonly id: string
  readonly slug: string
  readonly title: string
  readonly subtitle: string
  readonly editorialPhrase: string
  readonly description: string
  readonly year: string
  readonly client: string
  readonly role: string
  readonly tags: readonly string[]
  readonly metrics: readonly ProjectMetric[]
  readonly accentColor: string
  readonly liveUrl?: string
  readonly githubUrl?: string
  readonly previewImage: string
}
