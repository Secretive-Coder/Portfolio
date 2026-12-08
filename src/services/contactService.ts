import type { InquiryFormData } from '../types/inquiry'

interface ContactApiResponse {
  readonly ok?: boolean
  readonly error?: string
}

/**
 * Dispatches a contact inquiry to the `/api/contact` serverless endpoint.
 */
export async function submitInquiry(data: InquiryFormData): Promise<void> {
  const response = await fetch('/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })

  const result = (await response.json().catch(() => ({}))) as ContactApiResponse

  if (!response.ok) {
    throw new Error(
      result.error ?? 'Failed to dispatch inquiry. Please email directly instead.'
    )
  }
}
