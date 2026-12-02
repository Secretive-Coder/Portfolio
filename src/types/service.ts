export interface ServiceCapability {
  readonly id: string
  readonly number: string
  readonly title: string
  readonly tagline: string
  readonly description: string
  readonly deliverables: readonly string[]
  readonly tools: readonly string[]
}
