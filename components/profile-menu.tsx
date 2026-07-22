'use client'

import type { Route } from 'next'
import { useRouter } from 'next/navigation'

import Profile from '@/components/profile'
import { Button } from '@/components/ui/button'
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuLabel,
	DropdownMenuSeparator,
	DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { useDiscordAuth } from '@/hooks/use-discord-auth'
import {
	HelpCircle,
	LayoutDashboard,
	LogOut,
	Settings,
	User,
} from 'lucide-react'

export default function ProfileMenu() {
	const { user, signOut } = useDiscordAuth()
	const router = useRouter()

	if (!user) return null

	return (
		<DropdownMenu>
			<DropdownMenuTrigger asChild>
				<Button
					variant="ghost"
					className="relative h-10 w-10 rounded-full"
				>
					<Profile />
				</Button>
			</DropdownMenuTrigger>
			<DropdownMenuContent
				className="w-56 rounded-xs"
				align="end"
				forceMount
			>
				<DropdownMenuLabel className="font-normal">
					<div className="flex flex-col space-y-1">
						<p className="text-sm leading-none font-medium">
							{user.username}
						</p>
					</div>
				</DropdownMenuLabel>
				<DropdownMenuSeparator />

				<DropdownMenuItem
					className="rounded-xs"
					onClick={() => router.push('/dashboard' as Route)}
				>
					<LayoutDashboard className="mr-2 h-4 w-4" />
					<span>Dashboard</span>
				</DropdownMenuItem>

				<DropdownMenuItem
					className="rounded-xs"
					onClick={() => router.push('/profile' as Route)}
				>
					<User className="mr-2 h-4 w-4" />
					<span>Profile</span>
				</DropdownMenuItem>

				<DropdownMenuItem
					className="rounded-xs"
					onClick={() => router.push('/settings' as Route)}
				>
					<Settings className="mr-2 h-4 w-4" />
					<span>Settings</span>
				</DropdownMenuItem>

				<DropdownMenuSeparator />

				<DropdownMenuItem
					className="rounded-xs"
					onClick={() => router.push('/help' as Route)}
				>
					<HelpCircle className="mr-2 h-4 w-4" />
					<span>Help & Support</span>
				</DropdownMenuItem>

				<DropdownMenuSeparator />

				<DropdownMenuItem
					onClick={signOut}
					className="rounded-xs text-red-600 focus:text-red-600"
				>
					<LogOut className="mr-2 h-4 w-4" />
					<span>Log out</span>
				</DropdownMenuItem>
			</DropdownMenuContent>
		</DropdownMenu>
	)
}
