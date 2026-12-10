import pg from 'pg'
import { drizzle, type NodePgDatabase } from 'drizzle-orm/node-postgres'
import { isWaitlistEmail } from '#shared/utils/waitlist'
import { waitlistSubscriptions } from '../database/schema'

let db: NodePgDatabase | undefined

export default defineEventHandler(async (event) => {
  const body: unknown = await readBody(event)
  if (
    !body ||
    typeof body !== 'object' ||
    !('email' in body) ||
    typeof body.email !== 'string' ||
    !('consent' in body) ||
    body.consent !== true
  ) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Invalid subscription',
    })
  }

  const email = body.email.trim().toLowerCase()
  if (!isWaitlistEmail(email)) {
    throw createError({ statusCode: 400, statusMessage: 'Invalid email' })
  }

  const connectionString = process.env.DATABASE_URL
  if (!connectionString) {
    throw createError({
      statusCode: 503,
      statusMessage: 'Waitlist unavailable',
    })
  }

  db ??= drizzle(
    new pg.Pool({
      connectionString,
      connectionTimeoutMillis: 5000,
      statement_timeout: 15000,
      max: 5,
    }),
  )
  const [subscription] = await db
    .insert(waitlistSubscriptions)
    .values({ email })
    .onConflictDoNothing({ target: waitlistSubscriptions.email })
    .returning({ email: waitlistSubscriptions.email })
    .catch(() => {
      throw createError({
        statusCode: 503,
        statusMessage: 'Waitlist unavailable',
      })
    })

  if (subscription) {
    await sendWaitlistConfirmation(subscription.email)
  }
  return { ok: true }
})

async function sendWaitlistConfirmation(email: string) {
  const apiKey = process.env.BREVO_API_KEY?.trim()
  const senderEmail = process.env.BREVO_SENDER_EMAIL?.trim()
  const senderName = process.env.BREVO_SENDER_NAME?.trim() || 'Goododo'

  if (!apiKey || !senderEmail) return

  try {
    const htmlContent = await useStorage('assets:server').getItem<string>(
      'email-1-bienvenue.html',
    )
    if (!htmlContent) {
      console.error('[waitlist] Confirmation template missing')
      return
    }

    const response = await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers: {
        'api-key': apiKey,
        'content-type': 'application/json',
      },
      body: JSON.stringify({
        sender: { email: senderEmail, name: senderName },
        to: [{ email }],
        subject: "C'est noté 🌙",
        htmlContent,
      }),
      redirect: 'error',
      signal: AbortSignal.timeout(5000),
    })
    if (!response.ok) {
      console.error('[waitlist] Brevo confirmation rejected', response.status)
    }
  } catch {
    console.error('[waitlist] Brevo confirmation request failed')
  }
}
