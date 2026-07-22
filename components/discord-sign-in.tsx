'use client'
import { Button } from '@/components/ui/button'

import { useDiscordAuth } from '@/hooks/use-discord-auth'
import { useCallback, useEffect, useRef, useState } from 'react'

export function DiscordSignIn() {
	const { signIn, error } = useDiscordAuth()
	const [isOpening, setIsOpening] = useState(false)
	const hasAutoLaunched = useRef(false)

	const startSignIn = useCallback(async () => {
		setIsOpening(true)
		try {
			await signIn()
		} finally {
			setIsOpening(false)
		}
	}, [signIn])

	useEffect(() => {
		if (hasAutoLaunched.current) return
		hasAutoLaunched.current = true
		const timeout = setTimeout(startSignIn, 0)
		return () => clearTimeout(timeout)
	}, [startSignIn])

	return (
		<div className="flex flex-col items-center gap-2">
			<Button onClick={startSignIn} disabled={isOpening} size="lg">
				{isOpening ? 'Opening browser…' : 'Continue with Discord'}
			</Button>
			{error && <p className="text-sm text-red-400">{error}</p>}
		</div>
	)
}
