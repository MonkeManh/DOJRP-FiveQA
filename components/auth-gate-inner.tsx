'use client'

import type { Route } from 'next'
import { usePathname, useRouter } from 'next/navigation'
import { useEffect } from 'react'

import { useDiscordAuth } from '@/hooks/use-discord-auth'

export function AuthGateInner({ children }: { children: React.ReactNode }) {
	const { isLoaded, isSignedIn } = useDiscordAuth()
	const pathname = usePathname()
	const router = useRouter()

	useEffect(() => {
		if (isLoaded && !isSignedIn) {
			// Carries the page the user was trying to reach so sign-in can
			// send them back there instead of always landing on "/". Not a
			// route literal typedRoutes can verify statically (cast, same as
			// the env-sourced URLs in lib/env.ts).
			router.replace(
				`/sign-in?redirect=${encodeURIComponent(pathname)}` as Route
			)
		}
	}, [isLoaded, isSignedIn, pathname, router])

	if (!isLoaded || !isSignedIn) return null

	return children
}
