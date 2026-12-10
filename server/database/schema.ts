import { pgTable, text } from 'drizzle-orm/pg-core'

export const waitlistSubscriptions = pgTable('waitlist_subscriptions', {
  email: text('email').primaryKey(),
})
