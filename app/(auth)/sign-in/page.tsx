'use client'

import { DiscordSignIn } from '@/components/discord-sign-in'
import { useDiscordAuth } from '@/hooks/use-discord-auth'
import { ShieldCheck } from 'lucide-react'
import type { Route } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import { Suspense, useEffect } from 'react'

function isSafeRedirectPath(path: string | null): path is string {
	// Only ever follow a same-app relative path — "//evil.com" and
	// "https://evil.com" both parse as valid redirect targets otherwise,
	// turning this into an open redirect.
	return !!path && path.startsWith('/') && !path.startsWith('//')
}

function PostSignInRedirect({ isSignedIn }: { isSignedIn: boolean }) {
	const router = useRouter()
	const searchParams = useSearchParams()

	useEffect(() => {
		if (!isSignedIn) return
		const redirect = searchParams.get('redirect')
		router.replace((isSafeRedirectPath(redirect) ? redirect : '/') as Route)
	}, [isSignedIn, router, searchParams])

	return null
}

export default function SignInPage() {
	const { isLoaded, isSignedIn } = useDiscordAuth()

	return (
		<main className="bg-background flex min-h-screen items-center justify-center px-4 py-10">
			<Suspense fallback={null}>
				<PostSignInRedirect isSignedIn={isLoaded && isSignedIn} />
			</Suspense>

			{isLoaded && !isSignedIn && (
				<div className="w-full max-w-sm">
					{/* Brand */}
					<div className="mb-8 flex items-center justify-center">
						{/* Dark-text banner for light mode */}
						<Image
							src="/Banner_Dark.webp"
							alt="FiveQA — Emergency Dispatching"
							width={256}
							height={256}
							className="h-16 w-auto dark:hidden"
						/>
						{/* Light-text banner for dark mode */}
						<Image
							src="/Banner_Light.webp"
							alt="FiveQA — Emergency Dispatching"
							width={256}
							height={256}
							className="hidden h-16 w-auto dark:block"
						/>
					</div>

					{/* Card */}
					<div className="border-border bg-card rounded-2xl border p-8 shadow-sm">
						<div className="flex flex-col items-center text-center">
							<h1 className="text-card-foreground text-2xl font-semibold tracking-tight text-balance">
								Sign in to FiveQA
							</h1>
							<p className="text-muted-foreground mt-2 max-w-xs text-sm leading-relaxed text-pretty">
								We&apos;ll open your browser to sign in —
								you&apos;ll be brought back here automatically
								once you&apos;re signed in.
							</p>

							<div className="mt-6 w-full">
								<DiscordSignIn />
							</div>
						</div>

						<div className="border-border text-muted-foreground mt-6 flex items-center justify-center gap-1.5 border-t pt-5 text-xs">
							<ShieldCheck
								className="size-3.5"
								aria-hidden="true"
							/>
							<span>Secure sign-in handled in your browser</span>
						</div>
					</div>

					<p className="text-muted-foreground mt-6 text-center text-xs leading-relaxed">
						By continuing, you agree to our{' '}
						<Link
							className="text-foreground font-medium underline-offset-4 hover:underline"
							href="/terms-of-service"
						>
							Terms
						</Link>{' '}
						and{' '}
						<Link
							className="text-foreground font-medium underline-offset-4 hover:underline"
							href="/privacy-policy"
						>
							Privacy Policy
						</Link>
						.
					</p>
				</div>
			)}
		</main>
	)
}
