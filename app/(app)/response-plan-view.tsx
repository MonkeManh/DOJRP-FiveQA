'use client'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogHeader,
	DialogTitle,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { ScrollArea } from '@/components/ui/scroll-area'
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from '@/components/ui/table'
import { searchEmsPlans } from '@/data/plans/ems'
import type { ResponsePlan } from '@/models/interfaces'
import { ArrowLeft, Search, Siren, Truck } from 'lucide-react'
import { useMemo, useState } from 'react'

const PAGE_SIZE = 8

const responseModeClasses: Record<string, string> = {
	Hot: 'bg-red-600/15 text-red-700 dark:text-red-400',
	Cold: 'bg-blue-600/15 text-blue-700 dark:text-blue-400',
}

/* -------------------------------------------------------------------------- */
/*                          Response plan detail view                         */
/* -------------------------------------------------------------------------- */

export function ResponsePlanDetail({
	plan,
	onClose,
	onBack,
}: {
	plan: ResponsePlan
	onClose: () => void
	onBack: () => void
}) {
	const units = [...plan.units].sort((a, b) => {
		const pa = a.priority[0] ?? Number.MAX_SAFE_INTEGER
		const pb = b.priority[0] ?? Number.MAX_SAFE_INTEGER
		return pa - pb
	})

	return (
		<Dialog open onOpenChange={(open) => !open && onClose()}>
			<DialogContent
				size="full"
				showCloseButton={false}
				className="border-border bg-card flex h-[85vh] flex-col gap-0 p-0"
			>
				<DialogHeader className="border-border shrink-0 border-b px-6 py-4">
					<div className="flex items-center gap-3">
						<Button
							variant="ghost"
							size="icon"
							onClick={onBack}
							className="h-8 w-8"
						>
							<ArrowLeft className="h-4 w-4" />
						</Button>
						<div className="flex items-center gap-3">
							<div className="bg-ems/20 flex h-9 w-9 items-center justify-center rounded-lg">
								<Siren className="text-ems h-5 w-5" />
							</div>
							<div>
								<DialogTitle className="text-lg">
									{plan.name}
								</DialogTitle>
								<DialogDescription>
									EMS Response Plan
									{plan.incidentType
										? ` · ${plan.incidentType}`
										: ''}
								</DialogDescription>
							</div>
						</div>
					</div>
				</DialogHeader>

				<div className="min-h-0 flex-1 overflow-y-auto">
					<div className="space-y-4 p-6">
						<div className="mb-1 flex items-center gap-2">
							<Truck className="text-ems h-4 w-4" />
							<h3 className="text-muted-foreground text-sm font-semibold tracking-wider uppercase">
								Assigned Units
							</h3>
						</div>
						<div className="border-border overflow-hidden rounded-lg border">
							<Table>
								<TableHeader>
									<TableRow>
										<TableHead className="w-16">
											Priority
										</TableHead>
										<TableHead>Unit</TableHead>
										<TableHead>Mode</TableHead>
										<TableHead>Notification</TableHead>
									</TableRow>
								</TableHeader>
								<TableBody>
									{units.map((unit, i) => (
										<TableRow key={`${unit.name}-${i}`}>
											<TableCell className="text-muted-foreground font-mono">
												{unit.priority.join(', ')}
											</TableCell>
											<TableCell className="font-medium">
												{unit.name}
											</TableCell>
											<TableCell>
												{unit.responseMode ? (
													<Badge
														variant="secondary"
														className={
															responseModeClasses[
																unit
																	.responseMode
															] ?? ''
														}
													>
														{unit.responseMode}
													</Badge>
												) : (
													<span className="text-muted-foreground">
														&mdash;
													</span>
												)}
											</TableCell>
											<TableCell className="text-muted-foreground">
												{unit.notification ?? '—'}
											</TableCell>
										</TableRow>
									))}
								</TableBody>
							</Table>
						</div>
					</div>
				</div>
			</DialogContent>
		</Dialog>
	)
}

/* -------------------------------------------------------------------------- */
/*                      Response plan searchable listing                      */
/* -------------------------------------------------------------------------- */

export function ResponsePlanListModal({ onClose }: { onClose: () => void }) {
	const [query, setQuery] = useState('')
	const [page, setPage] = useState(0)
	const [selected, setSelected] = useState<ResponsePlan | null>(null)

	const plans = useMemo<ResponsePlan[]>(() => searchEmsPlans(query), [query])

	const pageCount = Math.max(1, Math.ceil(plans.length / PAGE_SIZE))
	const currentPage = Math.min(page, pageCount - 1)
	const pageItems = plans.slice(
		currentPage * PAGE_SIZE,
		currentPage * PAGE_SIZE + PAGE_SIZE
	)

	if (selected) {
		return (
			<ResponsePlanDetail
				plan={selected}
				onClose={onClose}
				onBack={() => setSelected(null)}
			/>
		)
	}

	return (
		<Dialog open onOpenChange={(open) => !open && onClose()}>
			<DialogContent className="border-border bg-card flex max-h-[85vh] max-w-2xl flex-col gap-0 p-0">
				<DialogHeader className="border-border bg-ems/5 border-b px-6 py-4">
					<DialogTitle className="flex items-center gap-3 text-lg">
						<div className="bg-ems/20 flex h-9 w-9 items-center justify-center rounded-lg">
							<Siren className="text-ems h-5 w-5" />
						</div>
						EMS - Response Plans
					</DialogTitle>
					<DialogDescription>
						Search and open EMS response plans
					</DialogDescription>
				</DialogHeader>

				<div className="border-border border-b p-4">
					<div className="relative">
						<Search className="text-muted-foreground absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2" />
						<Input
							autoFocus
							value={query}
							onChange={(e) => {
								setQuery(e.target.value)
								setPage(0)
							}}
							placeholder="Search by name, incident type, or unit..."
							className="pl-9"
							aria-label="Search response plans"
						/>
					</div>
				</div>

				<ScrollArea className="min-h-0 flex-1">
					<div className="grid gap-2 p-4">
						{pageItems.length === 0 && (
							<p className="text-muted-foreground py-8 text-center text-sm">
								No response plans match &ldquo;{query}&rdquo;.
							</p>
						)}
						{pageItems.map((plan) => (
							<button
								key={plan.id}
								onClick={() => setSelected(plan)}
								className="border-border bg-background/50 hover:bg-accent flex w-full items-center gap-3 rounded-lg border px-4 py-3 text-left transition-colors"
							>
								<span className="bg-ems/15 text-ems flex h-8 min-w-8 items-center justify-center rounded-md px-1.5 font-mono text-xs font-semibold">
									{plan.id}
								</span>
								<span className="flex-1 text-sm font-medium">
									{plan.name}
								</span>
								{plan.incidentType && (
									<Badge
										variant="outline"
										className="font-mono text-xs"
									>
										{plan.incidentType}
									</Badge>
								)}
								<span className="text-muted-foreground text-xs">
									{plan.units.length} unit
									{plan.units.length === 1 ? '' : 's'}
								</span>
							</button>
						))}
					</div>
				</ScrollArea>

				{plans.length > PAGE_SIZE && (
					<div className="border-border flex items-center justify-between border-t px-4 py-3">
						<span className="text-muted-foreground text-xs">
							Page {currentPage + 1} of {pageCount}
						</span>
						<div className="flex items-center gap-2">
							<Button
								variant="outline"
								size="sm"
								disabled={currentPage === 0}
								onClick={() => setPage(currentPage - 1)}
							>
								Previous
							</Button>
							<Button
								variant="outline"
								size="sm"
								disabled={currentPage >= pageCount - 1}
								onClick={() => setPage(currentPage + 1)}
							>
								Next
							</Button>
						</div>
					</div>
				)}
			</DialogContent>
		</Dialog>
	)
}
