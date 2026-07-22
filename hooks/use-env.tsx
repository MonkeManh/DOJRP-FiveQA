'use client'

import type { Route } from 'next'
import { createContext, PropsWithChildren, useContext } from 'react'

interface Env {
	ENVIRONMENT: 'local' | 'dev' | 'prod'
	DISCORD_CLIENT_ID: string
	DEVELOPER_DISCORD_URL: Route
	DISCORD_LINK: Route
	PATREON_LINK: Route
}

const EnvContext = createContext<Env | undefined>(undefined)

export function EnvProvider({
	children,
	value,
}: PropsWithChildren<{ value: Env }>) {
	return <EnvContext.Provider value={value}>{children}</EnvContext.Provider>
}

export function useEnv(assert = true): Env {
	const context = useContext(EnvContext)

	if (!context) {
		if (assert) {
			throw new Error('Failed to load environment variables')
		} else {
			return {
				ENVIRONMENT: 'local',
				DISCORD_CLIENT_ID: '',
				DEVELOPER_DISCORD_URL: '' as Route,
				DISCORD_LINK: '' as Route,
				PATREON_LINK: '' as Route,
			}
		}
	}

	return context
}
