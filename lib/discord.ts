import type {
	RESTAPIPartialCurrentUserGuild,
	RESTGetAPICurrentUserResult,
} from 'discord.js'

// Implicit grant (response_type=token): this app is a static export with no
// server, so there's nowhere to safely hold a client_secret for the
// authorization-code flow. The tradeoff is no refresh token — sessions just
// expire after expires_in and the user re-authenticates.
//
// Discord's OAuth2 client rejects non-http(s) redirect_uris (custom URI
// schemes are only supported by their separate Social SDK product), so the
// callback goes through a loopback HTTP server instead of a deep link — see
// src-tauri/src/discord_oauth.rs. This port must match OAUTH_CALLBACK_PORT
// there exactly, and must be registered as-is in the Discord application's
// OAuth2 redirect settings.
export const DISCORD_REDIRECT_URI = 'http://127.0.0.1:53791/callback'
export const DISCORD_OAUTH_SCOPES = ['identify', 'guilds'] as const

export function buildDiscordAuthorizeUrl(params: {
	clientId: string
	state: string
}): string {
	const url = new URL('https://discord.com/api/oauth2/authorize')
	url.searchParams.set('client_id', params.clientId)
	url.searchParams.set('redirect_uri', DISCORD_REDIRECT_URI)
	url.searchParams.set('response_type', 'token')
	url.searchParams.set('scope', DISCORD_OAUTH_SCOPES.join(' '))
	url.searchParams.set('state', params.state)
	return url.toString()
}

export interface DiscordCallbackToken {
	accessToken: string
	expiresAt: number
	state: string
}

// discord_oauth.rs's /complete handler forwards the callback as a raw query
// string (it already converted the implicit grant's fragment into one —
// see the comment on DISCORD_REDIRECT_URI above).
export function parseDiscordCallbackParams(
	rawQuery: string
): DiscordCallbackToken | null {
	const params = new URLSearchParams(rawQuery)
	const accessToken = params.get('access_token')
	const expiresIn = params.get('expires_in')
	const state = params.get('state')
	if (!accessToken || !expiresIn || !state) return null

	return {
		accessToken,
		expiresAt: Date.now() + Number(expiresIn) * 1000,
		state,
	}
}

export interface DiscordUser {
	id: string
	username: string
	avatarUrl: string | null
}

export interface DiscordGuild {
	id: string
	name: string
	iconUrl: string | null
}

function discordCdnAsset(path: string, hash: string | null): string | null {
	if (!hash) return null
	const ext = hash.startsWith('a_') ? 'gif' : 'png'
	return `https://cdn.discordapp.com/${path}/${hash}.${ext}`
}

export function toDiscordUser(raw: RESTGetAPICurrentUserResult): DiscordUser {
	return {
		id: raw.id,
		username: raw.username,
		avatarUrl: discordCdnAsset(`avatars/${raw.id}`, raw.avatar),
	}
}

export function toDiscordGuild(
	raw: RESTAPIPartialCurrentUserGuild
): DiscordGuild {
	return {
		id: raw.id,
		name: raw.name,
		iconUrl: discordCdnAsset(`icons/${raw.id}`, raw.icon),
	}
}
