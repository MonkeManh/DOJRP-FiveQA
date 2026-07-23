'use client'

import ProfileMenu from '@/components/profile-menu'
import Link from 'next/link'

export default function Navbar() {
	return (
		<header className="border-border bg-background/95 supports-backdrop-filter:bg-background/60 sticky top-0 z-40 w-full border-b backdrop-blur">
			<div className="flex h-14 items-center justify-between gap-4 px-4">
				{/* Logo / banner on the left */}
				<Link
					href="/"
					className="focus-visible:ring-ring flex items-center gap-2 rounded-md outline-none focus-visible:ring-2"
					aria-label="FiveQA home"
				>
					{/* eslint-disable-next-line @next/next/no-img-element */}
					<img
						src="/Logo.png"
						alt=""
						className="size-8 shrink-0"
						width={32}
						height={32}
					/>
					<span className="text-base font-semibold tracking-tight">
						FiveQA
					</span>
				</Link>

				{/* User profile / auth on the right */}
				<div className="flex items-center gap-2">
					<ProfileMenu />
				</div>
			</div>
		</header>
	)
}
