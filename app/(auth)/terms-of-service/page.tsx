import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'

export default function TermsOfServicePage() {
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
						Terms of Service
					</h1>

					{/*
						TODO: placeholder pending legal review — replace before shipping
						to real users. This only describes what the app currently does.
					*/}
					<div className="text-muted-foreground mt-4 space-y-4 text-sm leading-relaxed">
						<p>
							FiveQA is a desktop application for DOJRP emergency
							dispatching. Signing in requires a Discord account
							in good standing; access may be limited to members
							of specific Discord servers.
						</p>
						<p>
							You&apos;re responsible for how you use FiveQA and
							for keeping your Discord account secure. We may
							suspend access for accounts that abuse the service
							or violate the rules of the Discord servers FiveQA
							integrates with.
						</p>
						<p>
							FiveQA is provided as-is, without warranty of any
							kind. We&apos;re not liable for any damages arising
							from your use of the application.
						</p>
					</div>
				</div>
			</div>
		</main>
	)
}
