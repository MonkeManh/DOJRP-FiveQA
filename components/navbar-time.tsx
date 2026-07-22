'use client'

import { cn } from '@/lib/utils'
import { useEffect, useState } from 'react'
import { toast } from 'sonner'

export default function NavbarTime({ className }: { className?: string }) {
	const [isLoading, setIsLoading] = useState<boolean>(true)
	const [zuluTime, setZuluTime] = useState<string>('00:00:00')

	useEffect(() => {
		const updateZuluTime = () => {
			setZuluTime(new Date().toUTCString().split(' ')[4].substring(0, 8))
			setIsLoading(false)
		}

		updateZuluTime()
		const interval = setInterval(updateZuluTime, 1000)

		return () => {
			clearInterval(interval)
		}
	}, [])

	const handleClick = () => {
		navigator.clipboard.writeText(zuluTime)
		toast.info('Time copied', {
			description: new Date().toUTCString(),
			position: 'top-center',
		})
	}

	if (isLoading) {
		return null
	}

	return (
		<div
			className={`${cn('bg-muted cursor-pointer px-4 py-1 text-base font-medium tabular-nums', className)}`}
			onClick={handleClick}
		>
			{zuluTime}
		</div>
	)
}
