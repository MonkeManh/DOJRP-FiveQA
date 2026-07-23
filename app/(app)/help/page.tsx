'use client'

import Navbar from '@/components/navbar'
import {
	Accordion,
	AccordionContent,
	AccordionItem,
	AccordionTrigger,
} from '@/components/ui/accordion'
import { Button } from '@/components/ui/button'
import { LifeBuoy, MessageSquare } from 'lucide-react'
import Link from 'next/link'

const FAQS = [
	{
		question: 'What is FiveQA?',
		answer: 'FiveQA is a desktop app for creating and joining communities. Sign in, browse communities, and manage everything from a single native window.',
	},
	{
		question: 'How do I join a community?',
		answer: 'Open the Communities page from the navbar, find a community you like, and select Join. Some communities may require approval before you gain access.',
	},
	{
		question: 'How do I change my account settings?',
		answer: 'Open the profile menu in the top-right corner and choose Settings. From there you can update your profile details, preferences, and connected accounts.',
	},
	{
		question: 'I connected Discord but I still can’t see the Admin Panel.',
		answer: 'The Admin Panel only appears for authorized Discord accounts. Make sure the correct Discord account is linked under your profile, then sign out and back in to refresh your permissions.',
	},
	{
		question: 'How do I reset my password?',
		answer: 'Sign out, then choose “Forgot password” on the sign-in screen. We’ll email you a secure link to set a new password.',
	},
	{
		question: 'Is my data private?',
		answer: 'Your account data is only used to power your FiveQA experience. Review our privacy policy for full details on what we store and how it is protected.',
	},
]

export default function HelpPage() {
	return (
		<div className="flex min-h-screen flex-col">
			<Navbar />
			<main className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-10 px-4 py-10">
				<header className="flex flex-col gap-2">
					<div className="flex items-center gap-2">
						<LifeBuoy className="text-primary size-6" />
						<h1 className="text-2xl font-semibold tracking-tight text-balance">
							Help &amp; Support
						</h1>
					</div>
					<p className="text-muted-foreground text-pretty">
						Find quick answers to common questions, or reach out to
						our support team on Discord.
					</p>
				</header>

				<section
					aria-labelledby="faq-heading"
					className="flex flex-col gap-4"
				>
					<h2
						id="faq-heading"
						className="text-lg font-semibold tracking-tight"
					>
						Frequently asked questions
					</h2>
					<div className="bg-card border-border border">
						<Accordion type="single" collapsible className="px-4">
							{FAQS.map((faq, i) => (
								<AccordionItem
									key={faq.question}
									value={`item-${i}`}
								>
									<AccordionTrigger>
										{faq.question}
									</AccordionTrigger>
									<AccordionContent className="text-muted-foreground leading-relaxed">
										{faq.answer}
									</AccordionContent>
								</AccordionItem>
							))}
						</Accordion>
					</div>
				</section>

				<section
					aria-labelledby="support-heading"
					className="bg-card border-border flex flex-col gap-4 border p-6 sm:flex-row sm:items-center sm:justify-between"
				>
					<div className="flex flex-col gap-1">
						<h2
							id="support-heading"
							className="flex items-center gap-2 text-lg font-semibold tracking-tight"
						>
							<MessageSquare className="text-primary size-5" />
							Still need help?
						</h2>
						<p className="text-muted-foreground text-pretty">
							Our support team is active on Discord and usually
							replies within a few hours.
						</p>
					</div>
					<Link href="/links/discord">
						<Button type="button" className="shrink-0">
							Join our Discord
						</Button>
					</Link>
				</section>

				<p className="text-muted-foreground text-center text-sm">
					Prefer chat?{' '}
					<Link href="/links/discord">
						<button
							type="button"
							className="text-primary font-medium underline-offset-4 hover:underline"
						>
							Message the support team on Discord
						</button>
					</Link>
					.
				</p>
			</main>
		</div>
	)
}
