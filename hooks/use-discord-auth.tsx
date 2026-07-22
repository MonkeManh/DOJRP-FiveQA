'use client'

import { invoke } from '@tauri-apps/api/core'
import { listen } from '@tauri-apps/api/event'
import { openUrl } from '@tauri-apps/plugin-opener'
import type {
	RESTGetAPICurrentUserGuildsResult,
	RESTGetAPICurrentUserResult,
} from 'discord.js'
import {
	createContext,
	PropsWithChildren,
	useCallback,
	useContext,
	useEffect,
	useRef,
	useState,
} from 'react'

import { useEnv } from '@/hooks/use-env'
import {
	buildDiscordAuthorizeUrl,
	parseDiscordCallbackParams,
	toDiscordGuild,
	toDiscordUser,
	type DiscordGuild,
	type DiscordUser,
} from '@/lib/discord'

// Emitted by src-tauri/src/discord_oauth.rs's loopback server once the
// browser completes the redirect — payload is the callback query string, or
// null if the listener timed out waiting for it.
const OAUTH_CALLBACK_EVENT = 'discord-oauth-callback'
const SESSION_STORAGE_KEY = 'fiveqa.discord-session'

interface StoredSession {
	accessToken: string
	expiresAt: number
}

interface DiscordAuth {
	isLoaded: boolean
	isSignedIn: boolean
	user: DiscordUser | null
	guilds: DiscordGuild[] | null
	error: string | null
	signIn: () => Promise<void>
	signOut: () => void
}

const DiscordAuthContext = createContext<DiscordAuth | undefined>(undefined)

function readStoredSession(): StoredSession | null {
	try {
		const raw = localStorage.getItem(SESSION_STORAGE_KEY)
		if (!raw) return null
		const parsed = JSON.parse(raw) as StoredSession
		if (!parsed.accessToken || parsed.expiresAt <= Date.now()) return null
		return parsed
	} catch {
		return null
	}
}

function writeStoredSession(session: StoredSession | null) {
	if (session) {
		localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(session))
	} else {
		localStorage.removeItem(SESSION_STORAGE_KEY)
	}
}

export function DiscordAuthProvider({ children }: PropsWithChildren) {
	const env = useEnv()
	const [isLoaded, setIsLoaded] = useState(false)
	const [user, setUser] = useState<DiscordUser | null>(null)
	const [guilds, setGuilds] = useState<DiscordGuild[] | null>(null)
	const [error, setError] = useState<string | null>(null)
	const pendingStateRef = useRef<string | null>(null)

	const loadProfile = useCallback(async (session: StoredSession) => {
		try {
			const [meRes, guildsRes] = await Promise.all([
				fetch('https://discord.com/api/users/@me', {
					headers: { Authorization: `Bearer ${session.accessToken}` },
				}),
				fetch('https://discord.com/api/users/@me/guilds', {
					headers: { Authorization: `Bearer ${session.accessToken}` },
				}),
			])
			if (!meRes.ok || !guildsRes.ok) {
				throw new Error(
					'Your Discord session expired — please sign in again.'
				)
			}

			const me: RESTGetAPICurrentUserResult = await meRes.json()
			const myGuilds: RESTGetAPICurrentUserGuildsResult =
				await guildsRes.json()

			setUser(toDiscordUser(me))
			setGuilds(myGuilds.map(toDiscordGuild))
			setError(null)
		} catch (err) {
			writeStoredSession(null)
			setUser(null)
			setGuilds(null)
			setError(
				err instanceof Error
					? err.message
					: 'Failed to load Discord profile'
			)
		} finally {
			setIsLoaded(true)
		}
	}, [])

	const handleCallbackQuery = useCallback(
		(rawQuery: string) => {
			const token = parseDiscordCallbackParams(rawQuery)
			if (!token) return

			if (token.state !== pendingStateRef.current) {
				setError('Sign-in request expired — please try again.')
				return
			}
			pendingStateRef.current = null

			const session: StoredSession = {
				accessToken: token.accessToken,
				expiresAt: token.expiresAt,
			}
			writeStoredSession(session)
			setIsLoaded(false)
			void loadProfile(session)
		},
		[loadProfile]
	)

	useEffect(() => {
		// Deferred rather than called directly: the effect body itself must
		// stay synchronous (react-hooks/set-state-in-effect) — loadProfile's
		// own setState calls happen later, after its internal fetch settles.
		const timeout = setTimeout(() => {
			const stored = readStoredSession()
			if (stored) {
				void loadProfile(stored)
			} else {
				setIsLoaded(true)
			}
		}, 0)
		return () => clearTimeout(timeout)
	}, [loadProfile])

	useEffect(() => {
		let unlisten: (() => void) | undefined

		listen<string | null>(OAUTH_CALLBACK_EVENT, (event) => {
			if (event.payload) {
				handleCallbackQuery(event.payload)
			} else if (pendingStateRef.current) {
				pendingStateRef.current = null
				setError('Sign-in timed out — please try again.')
			}
		}).then((fn) => {
			unlisten = fn
		})

		return () => unlisten?.()
	}, [handleCallbackQuery])

	const signIn = useCallback(async () => {
		setError(null)
		const state = crypto.randomUUID()
		pendingStateRef.current = state

		try {
			await invoke('start_discord_oauth_listener')
		} catch (err) {
			pendingStateRef.current = null
			setError(
				typeof err === 'string'
					? err
					: 'Failed to start local sign-in server'
			)
			return
		}

		const authorizeUrl = buildDiscordAuthorizeUrl({
			clientId: env.DISCORD_CLIENT_ID,
			state,
		})
		await openUrl(authorizeUrl)
	}, [env.DISCORD_CLIENT_ID])

	const signOut = useCallback(() => {
		writeStoredSession(null)
		pendingStateRef.current = null
		setUser(null)
		setGuilds(null)
		setError(null)
	}, [])

	return (
		<DiscordAuthContext.Provider
			value={{
				isLoaded,
				isSignedIn: user !== null,
				user,
				guilds,
				error,
				signIn,
				signOut,
			}}
		>
			{children}
		</DiscordAuthContext.Provider>
	)
}

export function useDiscordAuth(): DiscordAuth {
	const context = useContext(DiscordAuthContext)
	if (!context) {
		throw new Error(
			'useDiscordAuth must be used within a DiscordAuthProvider'
		)
	}
	return context
}
