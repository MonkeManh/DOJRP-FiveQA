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
import { getEmsPlan, getEmsPlanName } from '@/data/plans/ems'
import { searchEmsProtocols } from '@/data/protocols/ems'
import type { EmsProtocol, ProtocolCodeGroup } from '@/models/interfaces'
import {
	ArrowLeft,
	BookText,
	ChevronDown,
	FileText,
	HelpCircle,
	LifeBuoy,
	ListChecks,
	Search,
	Stethoscope,
} from 'lucide-react'
import { useMemo, useState } from 'react'
import { ResponsePlanDetail } from './response-plan-view'

const PAGE_SIZE = 8

// Short response-priority -> long label, for the colored code grouping header.
const priorityLabels: Record<string, string> = {
	O: 'Omega',
	A: 'Alpha',
	B: 'Bravo',
	C: 'Charlie',
	D: 'Delta',
	E: 'Echo',
}

const priorityClasses: Record<string, string> = {
	O: 'bg-muted text-muted-foreground',
	A: 'bg-green-600/15 text-green-700 dark:text-green-400',
	B: 'bg-blue-600/15 text-blue-700 dark:text-blue-400',
	C: 'bg-amber-600/15 text-amber-700 dark:text-amber-400',
	D: 'bg-orange-600/15 text-orange-700 dark:text-orange-400',
	E: 'bg-red-600/15 text-red-700 dark:text-red-400',
}

function formatProtocolNumber(n: number): string {
	return n.toString().padStart(2, '0')
}

/* -------------------------------------------------------------------------- */
/*                            Protocol detail view                            */
/* -------------------------------------------------------------------------- */

/**
 * Renders the first-person script (read verbatim when the caller is the
 * patient) beneath the standard third-person text. Renders nothing when no
 * first-person variant has been authored.
 */
function FirstPersonScript({ text }: { text?: React.ReactNode }) {
	if (!text) return null
	return (
		<div className="border-ems/40 bg-ems/5 text-foreground/80 mt-2 rounded-md border-l-2 px-3 py-2 text-sm italic">
			<span className="text-ems mr-1.5 text-xs font-semibold tracking-wide uppercase not-italic">
				1st person
			</span>
			{text}
		</div>
	)
}

function SectionHeading({
	icon: Icon,
	children,
}: {
	icon: React.ComponentType<{ className?: string }>
	children: React.ReactNode
}) {
	return (
		<div className="mb-3 flex items-center gap-2">
			<Icon className="text-ems h-4 w-4" />
			<h3 className="text-muted-foreground text-sm font-semibold tracking-wider uppercase">
				{children}
			</h3>
		</div>
	)
}

/** A small response-plan badge that optionally deep-links into the plan. */
function PlanBadge({
	planId,
	onSelectPlan,
	variant = 'secondary',
}: {
	planId: number
	onSelectPlan: (planId: number) => void
	variant?: 'secondary' | 'outline'
}) {
	const planExists = getEmsPlan(planId) !== undefined
	if (!planExists) {
		return (
			<Badge variant={variant} className="shrink-0 font-medium">
				{getEmsPlanName(planId)}
			</Badge>
		)
	}
	return (
		<button
			type="button"
			onClick={() => onSelectPlan(planId)}
			className="shrink-0"
			aria-label={`Open response plan ${getEmsPlanName(planId)}`}
		>
			<Badge
				variant={variant}
				className="hover:bg-ems/20 hover:text-ems cursor-pointer font-medium transition-colors"
			>
				{getEmsPlanName(planId)}
			</Badge>
		</button>
	)
}

/**
 * A single determinant code row. Its suffixes are hidden by default and
 * revealed with a toggle so the code list stays compact.
 */
function CodeRow({
	code,
	onSelectPlan,
}: {
	code: ProtocolCodeGroup['codes'][number]
	onSelectPlan: (planId: number) => void
}) {
	// Suffixes are ordered alphabetically by their letter; the weight is shown
	// as a small badge rather than driving the order.
	const suffixes = (code.suffixes ?? [])
		.filter((s) => s.enabled !== false)
		.sort((a, b) =>
			a.suffix.localeCompare(b.suffix, undefined, { numeric: true })
		)
	const [showSuffixes, setShowSuffixes] = useState(false)

	return (
		<div className="px-4 py-3">
			<div className="flex items-start justify-between gap-4">
				<div className="flex min-w-0 items-start gap-3">
					<span className="text-foreground shrink-0 font-mono text-sm font-semibold">
						{code.code}
					</span>
					<div className="text-foreground/90 min-w-0 text-sm">
						{code.text}
					</div>
				</div>
				<div className="flex shrink-0 items-center gap-2">
					<PlanBadge
						planId={code.responsePlan}
						onSelectPlan={onSelectPlan}
					/>
				</div>
			</div>

			{/* Suffixes are collapsed by default to keep the list compact. */}
			{suffixes.length > 0 && (
				<div className="mt-2 ml-3">
					<button
						type="button"
						onClick={() => setShowSuffixes((v) => !v)}
						className="text-muted-foreground hover:text-ems flex items-center gap-1.5 rounded text-xs font-medium transition-colors"
						aria-expanded={showSuffixes}
					>
						<ChevronDown
							className={`h-3.5 w-3.5 transition-transform ${showSuffixes ? 'rotate-180' : ''}`}
						/>
						{showSuffixes ? 'Hide' : 'Show'} {suffixes.length}{' '}
						{suffixes.length === 1 ? 'suffix' : 'suffixes'}
					</button>

					{showSuffixes && (
						<div className="border-border mt-2 space-y-2 border-l-2 pl-4">
							{suffixes.map((suffix) => (
								<div
									key={suffix.suffix}
									className="flex items-start justify-between gap-4"
								>
									<div className="flex min-w-0 items-start gap-3">
										<span className="bg-ems/15 text-ems shrink-0 rounded px-1.5 font-mono text-xs font-semibold">
											{suffix.suffix}
										</span>
										<div className="text-muted-foreground min-w-0 text-sm">
											{suffix.text}
										</div>
									</div>
									<div className="flex shrink-0 items-center gap-2">
										<PlanBadge
											planId={suffix.responsePlan}
											onSelectPlan={onSelectPlan}
											variant="outline"
										/>
									</div>
								</div>
							))}
						</div>
					)}
				</div>
			)}
		</div>
	)
}

function CodeGroup({
	group,
	onSelectPlan,
}: {
	group: ProtocolCodeGroup
	onSelectPlan: (planId: number) => void
}) {
	// Display codes in their natural code order (e.g. 01A01, 01A02, …) rather
	// than by clinical weight. The codePriority weight is surfaced per-row.
	const enabledCodes = group.codes
		.filter((c) => c.enabled !== false)
		.sort((a, b) =>
			a.code.localeCompare(b.code, undefined, { numeric: true })
		)

	if (enabledCodes.length === 0) return null

	return (
		<div className="border-border overflow-hidden rounded-lg border">
			<div
				className={`flex items-center gap-2 px-4 py-2 text-sm font-semibold ${priorityClasses[group.priority] ?? 'bg-muted text-muted-foreground'}`}
			>
				<span className="font-mono">{group.priority}</span>
				<span>{priorityLabels[group.priority] ?? group.priority}</span>
			</div>
			<div className="divide-border divide-y">
				{enabledCodes.map((code) => (
					<CodeRow
						key={code.code}
						code={code}
						onSelectPlan={onSelectPlan}
					/>
				))}
			</div>
		</div>
	)
}

export function ProtocolDetail({
	protocol,
	onClose,
	onBack,
}: {
	protocol: EmsProtocol
	onClose: () => void
	onBack: () => void
}) {
	const definitions = protocol.definitions ?? []
	const questions = (protocol.questions ?? []).filter(
		(q) => q.enabled !== false
	)
	const codeGroups = protocol.detCodes ?? []
	const pdis = protocol.pdis ?? []
	const critPdis = protocol.critPdis ?? []
	const dlsLinks = protocol.dlsLinks ?? []

	const [planId, setPlanId] = useState<number | null>(null)
	const selectedPlan = planId !== null ? getEmsPlan(planId) : undefined

	// Clicking a response plan on a determinant code deep-links into that plan's
	// lookup view. Going back returns to the protocol.
	if (selectedPlan) {
		return (
			<ResponsePlanDetail
				plan={selectedPlan}
				onClose={onClose}
				onBack={() => setPlanId(null)}
			/>
		)
	}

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
							<div className="bg-ems/20 text-ems flex h-9 min-w-9 items-center justify-center rounded-lg px-2 font-mono text-sm font-semibold">
								{formatProtocolNumber(protocol.protocol)}
							</div>
							<div>
								<DialogTitle className="text-lg">
									{protocol.name}
								</DialogTitle>
								<DialogDescription>
									EMS Protocol &middot; Default code{' '}
									<span className="font-mono">
										{protocol.defaultCode}
									</span>
								</DialogDescription>
							</div>
						</div>
					</div>
				</DialogHeader>

				<div className="min-h-0 flex-1 overflow-y-auto">
					<div className="space-y-8 p-6">
						{/* Definitions */}
						{definitions.length > 0 && (
							<section>
								<SectionHeading icon={BookText}>
									Definitions
								</SectionHeading>
								<div className="grid gap-2">
									{definitions.map((def) => (
										<div
											key={def.id}
											className="border-border bg-background/50 rounded-lg border p-3"
										>
											<div className="text-foreground text-sm font-semibold">
												{def.term}
											</div>
											<div className="text-muted-foreground mt-1 text-sm">
												{def.definition}
											</div>
										</div>
									))}
								</div>
							</section>
						)}

						{/* Key Questions */}
						{questions.length > 0 && (
							<section>
								<SectionHeading icon={HelpCircle}>
									Key Questions
								</SectionHeading>
								<div className="space-y-3">
									{questions.map((q) => (
										<div
											key={q.questionId}
											className="border-border bg-background/50 rounded-lg border p-4"
										>
											<div className="text-foreground text-sm font-medium">
												{q.text}
											</div>
											<FirstPersonScript
												text={q.firstPersonText}
											/>
											{q.preRenderLogic && (
												<div className="bg-muted/60 text-muted-foreground mt-2 rounded-md px-3 py-2 text-xs">
													<span className="font-semibold tracking-wide uppercase">
														Shown when:{' '}
													</span>
													{q.preRenderLogic}
												</div>
											)}
											<ul className="mt-3 space-y-1.5">
												{q.answers
													.filter(
														(a) =>
															a.enabled !== false
													)
													.map((a) => (
														<li
															key={a.answer}
															className="flex items-start gap-2 text-sm"
														>
															<span className="bg-ems mt-1 h-1.5 w-1.5 shrink-0 rounded-full" />
															<span className="text-foreground/90">
																{a.answer}
															</span>
															{a.pushCodes?.map(
																(code) => (
																	<Badge
																		key={
																			code
																		}
																		variant="outline"
																		className="font-mono text-xs"
																	>
																		{code}
																	</Badge>
																)
															)}
														</li>
													))}
											</ul>
										</div>
									))}
								</div>
							</section>
						)}

						{/* Determinant Codes */}
						{codeGroups.length > 0 && (
							<section>
								<SectionHeading icon={ListChecks}>
									Determinant Codes
								</SectionHeading>
								<div className="space-y-3">
									{codeGroups.map((group) => (
										<CodeGroup
											key={group.priority}
											group={group}
											onSelectPlan={setPlanId}
										/>
									))}
								</div>
							</section>
						)}

						{/* PDIs */}
						{(pdis.length > 0 || critPdis.length > 0) && (
							<section>
								<SectionHeading icon={Stethoscope}>
									Post-Dispatch Instructions
								</SectionHeading>
								<div className="grid gap-2">
									{critPdis.map((pdi, i) => (
										<div
											key={`crit-${i}`}
											className="text-foreground/90 rounded-lg border border-red-600/30 bg-red-600/5 p-3 text-sm"
										>
											<Badge
												variant="destructive"
												className="mb-2"
											>
												Critical
											</Badge>
											{pdi.text}
											<FirstPersonScript
												text={pdi.firstPersonText}
											/>
										</div>
									))}
									{pdis.map((pdi, i) => (
										<div
											key={`pdi-${i}`}
											className="border-border bg-background/50 text-foreground/90 rounded-lg border p-3 text-sm"
										>
											{pdi.text}
											<FirstPersonScript
												text={pdi.firstPersonText}
											/>
										</div>
									))}
								</div>
							</section>
						)}

						{/* DLS Links */}
						{dlsLinks.length > 0 && (
							<section>
								<SectionHeading icon={LifeBuoy}>
									Dispatch Life Support
								</SectionHeading>
								<div className="grid gap-2">
									{dlsLinks.map((link, i) => (
										<div
											key={`dls-${i}`}
											className="border-border bg-background/50 flex items-center justify-between rounded-lg border px-4 py-3 text-sm"
										>
											<span className="text-foreground/90">
												{link.text}
											</span>
											<Badge
												variant="outline"
												className="font-mono text-xs"
											>
												{link.goto}
											</Badge>
										</div>
									))}
								</div>
							</section>
						)}
					</div>
				</div>
			</DialogContent>
		</Dialog>
	)
}

/* -------------------------------------------------------------------------- */
/*                         Protocol searchable listing                        */
/* -------------------------------------------------------------------------- */

export function ProtocolListModal({ onClose }: { onClose: () => void }) {
	const [query, setQuery] = useState('')
	const [page, setPage] = useState(0)
	const [selected, setSelected] = useState<EmsProtocol | null>(null)

	const protocols = useMemo<EmsProtocol[]>(() => {
		return searchEmsProtocols(query).map((r) => r.protocol)
	}, [query])

	const pageCount = Math.max(1, Math.ceil(protocols.length / PAGE_SIZE))
	const currentPage = Math.min(page, pageCount - 1)
	const pageItems = protocols.slice(
		currentPage * PAGE_SIZE,
		currentPage * PAGE_SIZE + PAGE_SIZE
	)

	if (selected) {
		return (
			<ProtocolDetail
				protocol={selected}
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
							<FileText className="text-ems h-5 w-5" />
						</div>
						EMS - Protocols
					</DialogTitle>
					<DialogDescription>
						Search and open EMS dispatch protocols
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
							placeholder="Search by name or protocol number..."
							className="pl-9"
							aria-label="Search protocols"
						/>
					</div>
				</div>

				<ScrollArea className="min-h-0 flex-1">
					<div className="grid gap-2 p-4">
						{pageItems.length === 0 && (
							<p className="text-muted-foreground py-8 text-center text-sm">
								No protocols match &ldquo;{query}&rdquo;.
							</p>
						)}
						{pageItems.map((protocol) => (
							<button
								key={protocol.protocol}
								onClick={() => setSelected(protocol)}
								className="border-border bg-background/50 hover:bg-accent flex w-full items-center gap-3 rounded-lg border px-4 py-3 text-left transition-colors"
							>
								<span className="bg-ems/15 text-ems flex h-8 min-w-8 items-center justify-center rounded-md px-1.5 font-mono text-xs font-semibold">
									{formatProtocolNumber(protocol.protocol)}
								</span>
								<span className="flex-1 text-sm font-medium">
									{protocol.name}
								</span>
								<span className="text-muted-foreground font-mono text-xs">
									{protocol.defaultCode}
								</span>
							</button>
						))}
					</div>
				</ScrollArea>

				{protocols.length > PAGE_SIZE && (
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
