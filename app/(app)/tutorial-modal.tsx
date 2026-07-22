import { Button } from '@/components/ui/button'
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
} from '@/components/ui/dialog'
import { Kbd } from '@/components/ui/kbd'
import {
	CheckCircle2,
	Flame,
	Heart,
	Info,
	Keyboard,
	MapPin,
	Phone,
	Radio,
	Send,
	Shield,
} from 'lucide-react'
import { useEffect, useState } from 'react'

export default function TutorialModal() {
	const [showTutorial, setShowTutorial] = useState(false)
	const [tutorialStep, setTutorialStep] = useState(0)
	const totalTutorialSteps = 6

	const completeTutorial = () => {
		// Set cookie to expire in 1 year
		const expiryDate = new Date()
		expiryDate.setFullYear(expiryDate.getFullYear() + 1)
		document.cookie = `tutorialCompleted=true; expires=${expiryDate.toUTCString()}; path=/`
		setShowTutorial(false)
		setTutorialStep(0)
	}

	const nextTutorialStep = () => {
		if (tutorialStep < totalTutorialSteps - 1) {
			setTutorialStep(tutorialStep + 1)
		} else {
			completeTutorial()
		}
	}

	const prevTutorialStep = () => {
		if (tutorialStep > 0) {
			setTutorialStep(tutorialStep - 1)
		}
	}

	useEffect(() => {
		const checkTutorialCookie = () => {
			const tutorialCompleted = document.cookie
				.split('; ')
				.find((row) => row.startsWith('tutorialCompleted='))
				?.split('=')[1]

			if (tutorialCompleted !== 'true') {
				setShowTutorial(true)
			}
		}

		checkTutorialCookie()
	}, [])

	return (
		<Dialog
			open={showTutorial}
			onOpenChange={(open) => !open && completeTutorial()}
		>
			<DialogContent className="border-border bg-card max-w-md">
				<DialogHeader>
					<DialogTitle className="flex items-center gap-2 text-lg">
						{tutorialStep === 0 && (
							<Info className="text-muted-foreground h-5 w-5" />
						)}
						{tutorialStep === 1 && (
							<Radio className="text-muted-foreground h-5 w-5" />
						)}
						{tutorialStep === 2 && (
							<Phone className="text-muted-foreground h-5 w-5" />
						)}
						{tutorialStep === 3 && (
							<Send className="text-muted-foreground h-5 w-5" />
						)}
						{tutorialStep === 4 && (
							<MapPin className="text-muted-foreground h-5 w-5" />
						)}
						{tutorialStep === 5 && (
							<Keyboard className="text-muted-foreground h-5 w-5" />
						)}
						{tutorialStep === 0 && 'Welcome to Dispatch'}
						{tutorialStep === 1 && 'Units Tab'}
						{tutorialStep === 2 && 'Calls Tab'}
						{tutorialStep === 3 && 'New Dispatch Tab'}
						{tutorialStep === 4 && 'Map View Tab'}
						{tutorialStep === 5 && 'Keyboard Shortcuts'}
					</DialogTitle>
					<DialogDescription>
						{tutorialStep === 0
							? 'Quick start guide'
							: `Step ${tutorialStep} of ${totalTutorialSteps - 1}`}
					</DialogDescription>
				</DialogHeader>

				<div className="py-4">
					{/* Step 0: Welcome */}
					{tutorialStep === 0 && (
						<div className="space-y-4">
							<div className="from-ems/20 via-fire/20 to-police/20 mx-auto flex h-20 w-20 items-center justify-center rounded-2xl bg-linear-to-br">
								<Radio className="text-foreground h-10 w-10" />
							</div>
							<div className="space-y-3 text-center">
								<p className="text-foreground text-base font-medium">
									Welcome to the Dispatch Center
								</p>
								<p className="text-muted-foreground px-2 text-sm">
									This quick tutorial will walk you through
									the main features of your dispatch
									interface. It only takes a minute.
								</p>
								<div className="flex justify-center gap-6 pt-2">
									<div className="flex flex-col items-center gap-1">
										<div className="bg-ems/20 flex h-10 w-10 items-center justify-center rounded-lg">
											<Heart className="text-ems h-5 w-5" />
										</div>
										<span className="text-muted-foreground text-xs">
											EMS
										</span>
									</div>
									<div className="flex flex-col items-center gap-1">
										<div className="bg-fire/20 flex h-10 w-10 items-center justify-center rounded-lg">
											<Flame className="text-fire h-5 w-5" />
										</div>
										<span className="text-muted-foreground text-xs">
											Fire
										</span>
									</div>
									<div className="flex flex-col items-center gap-1">
										<div className="bg-police/20 flex h-10 w-10 items-center justify-center rounded-lg">
											<Shield className="text-police h-5 w-5" />
										</div>
										<span className="text-muted-foreground text-xs">
											Police
										</span>
									</div>
								</div>
							</div>
						</div>
					)}

					{/* Step 1: Units Tab */}
					{tutorialStep === 1 && (
						<div className="space-y-4">
							<div className="bg-ems/20 mx-auto flex h-16 w-16 items-center justify-center rounded-xl">
								<Radio className="text-ems h-8 w-8" />
							</div>
							<div className="space-y-2 text-center">
								<p className="text-foreground text-sm">
									The{' '}
									<span className="font-semibold">Units</span>{' '}
									tab is your command center for all active
									units.
								</p>
								<ul className="text-muted-foreground space-y-1 px-4 text-left text-sm">
									<li className="flex items-center gap-2">
										<CheckCircle2 className="text-status-available h-3 w-3 shrink-0" />
										View all EMS, Fire, and Police units
									</li>
									<li className="flex items-center gap-2">
										<CheckCircle2 className="text-status-available h-3 w-3 shrink-0" />
										Update unit status in real-time
									</li>
									<li className="flex items-center gap-2">
										<CheckCircle2 className="text-status-available h-3 w-3 shrink-0" />
										Add new units or remove existing ones
									</li>
									<li className="flex items-center gap-2">
										<CheckCircle2 className="text-status-available h-3 w-3 shrink-0" />
										Filter by type or status
									</li>
								</ul>
							</div>
						</div>
					)}

					{/* Step 2: Calls Tab */}
					{tutorialStep === 2 && (
						<div className="space-y-4">
							<div className="mx-auto flex h-16 w-16 items-center justify-center rounded-xl bg-orange-500/20">
								<Phone className="h-8 w-8 text-orange-500" />
							</div>
							<div className="space-y-2 text-center">
								<p className="text-foreground text-sm">
									The{' '}
									<span className="font-semibold">Calls</span>{' '}
									tab displays all incidents.
								</p>
								<ul className="text-muted-foreground space-y-1 px-4 text-left text-sm">
									<li className="flex items-center gap-2">
										<CheckCircle2 className="text-status-available h-3 w-3 shrink-0" />
										View active and completed calls
									</li>
									<li className="flex items-center gap-2">
										<CheckCircle2 className="text-status-available h-3 w-3 shrink-0" />
										See priority levels and assigned units
									</li>
									<li className="flex items-center gap-2">
										<CheckCircle2 className="text-status-available h-3 w-3 shrink-0" />
										Update call status or mark complete
									</li>
									<li className="flex items-center gap-2">
										<CheckCircle2 className="text-status-available h-3 w-3 shrink-0" />
										View detailed call information
									</li>
								</ul>
							</div>
						</div>
					)}

					{/* Step 3: New Dispatch Tab */}
					{tutorialStep === 3 && (
						<div className="space-y-4">
							<div className="bg-fire/20 mx-auto flex h-16 w-16 items-center justify-center rounded-xl">
								<Send className="text-fire h-8 w-8" />
							</div>
							<div className="space-y-2 text-center">
								<p className="text-foreground text-sm">
									The{' '}
									<span className="font-semibold">
										New Dispatch
									</span>{' '}
									tab creates new incidents.
								</p>
								<ul className="text-muted-foreground space-y-1 px-4 text-left text-sm">
									<li className="flex items-center gap-2">
										<CheckCircle2 className="text-status-available h-3 w-3 shrink-0" />
										Enter incident type and location
									</li>
									<li className="flex items-center gap-2">
										<CheckCircle2 className="text-status-available h-3 w-3 shrink-0" />
										Set priority level (Low to Critical)
									</li>
									<li className="flex items-center gap-2">
										<CheckCircle2 className="text-status-available h-3 w-3 shrink-0" />
										Assign available units to respond
									</li>
									<li className="flex items-center gap-2">
										<CheckCircle2 className="text-status-available h-3 w-3 shrink-0" />
										Add caller info and notes
									</li>
								</ul>
							</div>
						</div>
					)}

					{/* Step 4: Map View Tab */}
					{tutorialStep === 4 && (
						<div className="space-y-4">
							<div className="mx-auto flex h-16 w-16 items-center justify-center rounded-xl bg-cyan-500/20">
								<MapPin className="h-8 w-8 text-cyan-500" />
							</div>
							<div className="space-y-2 text-center">
								<p className="text-foreground text-sm">
									The{' '}
									<span className="font-semibold">
										Map View
									</span>{' '}
									tab shows unit positions.
								</p>
								<ul className="text-muted-foreground space-y-1 px-4 text-left text-sm">
									<li className="flex items-center gap-2">
										<CheckCircle2 className="text-status-available h-3 w-3 shrink-0" />
										Visual overview of all units
									</li>
									<li className="flex items-center gap-2">
										<CheckCircle2 className="text-status-available h-3 w-3 shrink-0" />
										Color-coded by service type
									</li>
									<li className="flex items-center gap-2">
										<CheckCircle2 className="text-status-available h-3 w-3 shrink-0" />
										See unit status at a glance
									</li>
									<li className="flex items-center gap-2">
										<CheckCircle2 className="text-status-available h-3 w-3 shrink-0" />
										Quickly identify available resources
									</li>
								</ul>
							</div>
						</div>
					)}

					{/* Step 5: Keyboard Shortcuts */}
					{tutorialStep === 5 && (
						<div className="space-y-4">
							<div className="bg-muted mx-auto flex h-16 w-16 items-center justify-center rounded-xl">
								<Keyboard className="text-foreground h-8 w-8" />
							</div>
							<div className="space-y-3 text-center">
								<p className="text-foreground text-sm">
									Use{' '}
									<span className="font-semibold">
										keyboard shortcuts
									</span>{' '}
									for faster navigation.
								</p>
								<div className="grid grid-cols-2 gap-2 px-2 text-sm">
									<div className="border-border bg-background/50 flex items-center justify-between rounded-md border px-3 py-2">
										<span className="text-muted-foreground">
											Units
										</span>
										<div className="flex items-center gap-1">
											<Kbd>U</Kbd>
											<span className="text-muted-foreground text-xs">
												/
											</span>
											<Kbd>1</Kbd>
										</div>
									</div>
									<div className="border-border bg-background/50 flex items-center justify-between rounded-md border px-3 py-2">
										<span className="text-muted-foreground">
											Calls
										</span>
										<div className="flex items-center gap-1">
											<Kbd>C</Kbd>
											<span className="text-muted-foreground text-xs">
												/
											</span>
											<Kbd>2</Kbd>
										</div>
									</div>
									<div className="border-border bg-background/50 flex items-center justify-between rounded-md border px-3 py-2">
										<span className="text-muted-foreground">
											Dispatch
										</span>
										<div className="flex items-center gap-1">
											<Kbd>D</Kbd>
											<span className="text-muted-foreground text-xs">
												/
											</span>
											<Kbd>3</Kbd>
										</div>
									</div>
									<div className="border-border bg-background/50 flex items-center justify-between rounded-md border px-3 py-2">
										<span className="text-muted-foreground">
											Map
										</span>
										<div className="flex items-center gap-1">
											<Kbd>M</Kbd>
											<span className="text-muted-foreground text-xs">
												/
											</span>
											<Kbd>4</Kbd>
										</div>
									</div>
								</div>
							</div>
						</div>
					)}
				</div>

				{/* Progress dots */}
				<div className="flex justify-center gap-1.5 pb-2">
					{Array.from({ length: totalTutorialSteps }).map((_, i) => (
						<button
							key={i}
							onClick={() => setTutorialStep(i)}
							className={`h-2 w-2 rounded-full transition-colors ${
								i === tutorialStep
									? 'bg-foreground'
									: 'bg-muted-foreground/30'
							}`}
							aria-label={`Go to step ${i + 1}`}
						/>
					))}
				</div>

				<DialogFooter className="flex gap-2 sm:gap-2">
					{tutorialStep > 0 ? (
						<Button
							variant="outline"
							onClick={prevTutorialStep}
							className="flex-1"
						>
							Back
						</Button>
					) : (
						<Button
							variant="ghost"
							onClick={completeTutorial}
							className="text-muted-foreground flex-1"
						>
							Skip
						</Button>
					)}
					<Button onClick={nextTutorialStep} className="flex-1">
						{tutorialStep === totalTutorialSteps - 1
							? 'Get Started'
							: 'Next'}
					</Button>
				</DialogFooter>
			</DialogContent>
		</Dialog>
	)
}
