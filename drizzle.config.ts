import { existsSync } from 'node:fs'
import { loadEnvFile } from 'node:process'
import { defineConfig } from 'drizzle-kit'

if (existsSync('.env')) loadEnvFile('.env')

const url = process.env.DATABASE_URL
if (!url) throw new Error('DATABASE_URL doit être renseignée.')

export default defineConfig({
  dialect: 'postgresql',
  schema: './server/database/schema.ts',
  schemaFilter: ['public'],
  tablesFilter: ['waitlist_subscriptions'],
  dbCredentials: { url },
})
