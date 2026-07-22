import type { Route } from 'next'
import 'server-only'
import { z } from 'zod/v4'

// Schema keys are unprefixed for ergonomics (env.WEBSITE_URL, not
// env.NEXT_PUBLIC_WEBSITE_URL) — mapped explicitly below since the app is a
// static export with no server at runtime, so every one of these has to be
// a NEXT_PUBLIC_* var to reach the client bundle at all.
const envSchema = z.object({
	ENVIRONMENT: z.enum(['prod', 'dev', 'local']).default('local'),
	DISCORD_CLIENT_ID: z.string().min(1),
	DEVELOPER_DISCORD_URL: z
		.url()
		.default('https://discord.com/users/790260096063635467'),
	DISCORD_LINK: z.url().default('https://discord.gg/QdWDgf4vwA'),
	PATREON_LINK: z.url().default('https://patreon.com/fiveqa'),
})

const parsed = envSchema.parse({
	ENVIRONMENT: process.env.NEXT_PUBLIC_ENVIRONMENT,
	DISCORD_CLIENT_ID: process.env.NEXT_PUBLIC_DISCORD_CLIENT_ID,
	DEVELOPER_DISCORD_URL: process.env.NEXT_PUBLIC_DEVELOPER_DISCORD_URL,
	DISCORD_LINK: process.env.NEXT_PUBLIC_DISCORD_LINK,
	PATREON_LINK: process.env.NEXT_PUBLIC_PATREON_LINK,
})

// typedRoutes only checks route literals Next discovers at build time —
// env-sourced strings are runtime values, so they can never satisfy that
// check statically even when valid (these are all external URLs, so they
// never could). Cast once, here, at the boundary, rather than at every
// call site that navigates with one of these.
export const env = {
	...parsed,
	DEVELOPER_DISCORD_URL: parsed.DEVELOPER_DISCORD_URL as Route,
	DISCORD_LINK: parsed.DISCORD_LINK as Route,
	PATREON_LINK: parsed.PATREON_LINK as Route,
}
