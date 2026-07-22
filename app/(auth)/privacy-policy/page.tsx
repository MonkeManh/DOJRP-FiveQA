import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'

export default function PrivacyPolicyPage() {
	return (
		<main className="bg-background flex min-h-screen justify-center px-4 py-10">
			<div className="w-full max-w-lg">
				<Link
					href="/sign-in"
					className="text-muted-foreground hover:text-foreground mb-6 inline-flex items-center gap-1.5 text-sm"
				>
					<ArrowLeft className="size-3.5" aria-hidden="true" />
					Back
				</Link>

				<div className="border-border bg-card rounded-2xl border p-8 shadow-sm">
					<h1 className="text-card-foreground text-xl font-semibold tracking-tight">
						Privacy Policy
					</h1>

					{/*
						TODO: placeholder pending legal review — replace before shipping
						to real users. This only describes what the app currently does.
					*/}
					<div className="text-muted-foreground mt-4 space-y-4 text-sm leading-relaxed">
						<p>
							FiveQA has no backend server — there&apos;s nowhere
							for your data to be sent. Signing in with Discord
							requests your Discord user ID, username, avatar, and
							the list of servers you&apos;re a member of (
							<code className="text-foreground">identify</code>{' '}
							and <code className="text-foreground">guilds</code>{' '}
							scopes), which we use only to confirm you&apos;re a
							member of the servers FiveQA is built for.
						</p>
						<p>
							Your Discord access token and profile data are
							stored locally on your device and are never
							transmitted anywhere except directly to
							Discord&apos;s own API. We don&apos;t operate any
							servers that log, store, or process this data.
						</p>
						<p>
							Signing out clears your session from local storage.
							You can also revoke FiveQA&apos;s access at any time
							from Discord&apos;s Authorized Apps settings.
						</p>
					</div>
				</div>
			</div>
		</main>
	)
}
