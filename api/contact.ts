interface InquiryPayload {
  readonly name: string
  readonly email: string
  readonly service: string
  readonly budget: string
  readonly message: string
}

interface ResendErrorResponse {
  readonly message?: string
}

function jsonResponse(body: Record<string, unknown>, status: number): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  })
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

function parseInquiryPayload(raw: unknown): InquiryPayload | null {
  if (typeof raw !== 'object' || raw === null) return null

  const record = raw as Record<string, unknown>
  if (
    !isNonEmptyString(record.name) ||
    !isNonEmptyString(record.email) ||
    !isNonEmptyString(record.service) ||
    !isNonEmptyString(record.budget) ||
    !isNonEmptyString(record.message)
  ) {
    return null
  }

  const email = record.email.trim()
  if (!isValidEmail(email)) return null

  return {
    name: record.name.trim(),
    email,
    service: record.service.trim(),
    budget: record.budget.trim(),
    message: record.message.trim(),
  }
}

function escapeHtml(text: string): string {
  return text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;')
}

interface NodeProcessLike {
  readonly env?: Record<string, string | undefined>
}

function getEnv(key: string): string | undefined {
  const proc = (globalThis as { readonly process?: NodeProcessLike }).process
  return proc?.env?.[key]
}

/**
 * Vercel Serverless Function (`POST /api/contact`) that forwards portfolio
 * inquiries to the owner's inbox via the Resend REST API.
 */
export async function POST(request: Request): Promise<Response> {
  const apiKey = getEnv('RESEND_API_KEY')
  if (!apiKey) {
    return jsonResponse(
      { error: 'Email service is not configured. Set RESEND_API_KEY in environment variables.' },
      500
    )
  }

  let rawBody: unknown
  try {
    rawBody = await request.json()
  } catch {
    return jsonResponse({ error: 'Invalid JSON request body.' }, 400)
  }

  const payload = parseInquiryPayload(rawBody)
  if (!payload) {
    return jsonResponse(
      { error: 'Please provide a valid name, email, service, budget, and message.' },
      400
    )
  }

  const toEmail = getEnv('CONTACT_TO_EMAIL') ?? 'handiqueprogyan2001@gmail.com'
  const fromEmail =
    getEnv('RESEND_FROM_EMAIL') ?? 'Portfolio Inquiry <onboarding@resend.dev>'

  const html = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; background: #0a0a0f; color: #f3f3f6; border: 1px solid #262633; border-radius: 12px;">
      <p style="font-size: 11px; letter-spacing: 0.15em; text-transform: uppercase; color: #818cf8; margin: 0 0 8px;">New Portfolio Inquiry</p>
      <h2 style="margin: 0 0 20px; font-size: 22px; color: #ffffff;">${escapeHtml(payload.name)}</h2>
      <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px; font-size: 14px;">
        <tr>
          <td style="padding: 8px 0; color: #a1a1aa; width: 120px;">Email</td>
          <td style="padding: 8px 0; color: #ffffff;">${escapeHtml(payload.email)}</td>
        </tr>
        <tr>
          <td style="padding: 8px 0; color: #a1a1aa;">Capability</td>
          <td style="padding: 8px 0; color: #ffffff;">${escapeHtml(payload.service)}</td>
        </tr>
        <tr>
          <td style="padding: 8px 0; color: #a1a1aa;">Budget</td>
          <td style="padding: 8px 0; color: #ffffff;">${escapeHtml(payload.budget)}</td>
        </tr>
      </table>
      <div style="padding: 16px; background: #12121a; border: 1px solid #262633; border-radius: 8px;">
        <p style="font-size: 11px; letter-spacing: 0.1em; text-transform: uppercase; color: #a1a1aa; margin: 0 0 8px;">Project Details</p>
        <p style="margin: 0; font-size: 14px; line-height: 1.6; color: #e4e4e7; white-space: pre-wrap;">${escapeHtml(payload.message)}</p>
      </div>
    </div>
  `

  const text = [
    `New Portfolio Inquiry from ${payload.name}`,
    `Email: ${payload.email}`,
    `Capability: ${payload.service}`,
    `Budget: ${payload.budget}`,
    '',
    'Project Details:',
    payload.message,
  ].join('\n')

  try {
    const resendRes = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: payload.email,
        subject: `Portfolio Inquiry: ${payload.service} — ${payload.name}`,
        html,
        text,
      }),
    })

    if (!resendRes.ok) {
      const errorData = (await resendRes.json().catch(() => ({}))) as ResendErrorResponse
      return jsonResponse(
        { error: errorData.message ?? 'Failed to send email via Resend.' },
        502
      )
    }

    return jsonResponse({ ok: true }, 200)
  } catch {
    return jsonResponse({ error: 'Unable to reach email service.' }, 502)
  }
}
