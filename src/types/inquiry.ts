export type ServiceType =
  | 'Creative Web & 3D'
  | 'Full-Stack Web App'
  | 'Architecture & Strategy'
  | 'Performance & Motion'

export type BudgetRange =
  | '$5k - $10k'
  | '$10k - $25k'
  | '$25k - $50k'
  | '$50k+'

export interface InquiryFormData {
  readonly name: string
  readonly email: string
  readonly service: ServiceType
  readonly budget: BudgetRange
  readonly message: string
}
