'use client'

import { useEnv } from '@/hooks/use-env'
import { openUrl } from '@tauri-apps/plugin-opener'
import { use } from 'react'

// Retrieve the [platform] parameter from the URL
interface LinksPageProps {
	params: Promise<{
		platform: string
	}>
}

export default function LinksPage({ params }: LinksPageProps) {
	const { platform } = use(params)
	const { DISCORD_LINK, PATREON_LINK } = useEnv()

	switch (platform) {
		case 'discord':
			return openUrl(`${DISCORD_LINK}`)
		case 'patreon':
			return openUrl(`${PATREON_LINK}`)
		default:
			return (
				<main>
					<div>Links Page!</div>
				</main>
			)
	}
}
