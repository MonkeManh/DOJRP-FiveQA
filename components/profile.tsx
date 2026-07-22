'use client'

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { useDiscordAuth } from '@/hooks/use-discord-auth'

export default function Profile() {
	const { user } = useDiscordAuth()
	if (!user) return null

	return (
		<Avatar>
			<AvatarImage
				src={user.avatarUrl ?? undefined}
				alt={user.username}
			/>
			<AvatarFallback>
				{user.username.charAt(0).toUpperCase()}
			</AvatarFallback>
		</Avatar>
	)
}
