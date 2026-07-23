'use client'

import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from '@/components/ui/select'
import { Spinner } from '@/components/ui/spinner'
import { Ambulance, Flame, MapPin, Search, Shield, User } from 'lucide-react'
import type { Route } from 'next'
import { useRouter } from 'next/navigation'
import { useMemo, useState } from 'react'

type CallStatus = 'In Progress' | 'Abandoned' | 'Completed' | 'Cleared'

type CallService = 'ems' | 'fire' | 'police'

const STATUS_OPTIONS: CallStatus[] = [
	'In Progress',
	'Abandoned',
	'Completed',
	'Cleared',
]

const statusStyles: Record<CallStatus, string> = {
	'In Progress': 'border-blue-500/30 bg-blue-500/10 text-blue-600',
	Abandoned: 'border-amber-500/30 bg-amber-500/10 text-amber-600',
	Completed: 'border-muted-foreground/30 bg-muted text-muted-foreground',
	Cleared: 'border-muted-foreground/30 bg-muted text-muted-foreground',
}

const serviceConfig: Record<
	CallService,
	{ label: string; icon: typeof Ambulance; className: string }
> = {
	ems: { label: 'EMS', icon: Ambulance, className: 'text-green-600' },
	fire: { label: 'Fire', icon: Flame, className: 'text-red-600' },
	police: { label: 'Police', icon: Shield, className: 'text-blue-600' },
}

interface CallListItem {
	id: string
	runNumber: string
	service: CallService
	location: string
	locName?: string
	municipality?: string
	createdByName: string
	createdAt: number
	status: CallStatus
}

interface CallListResult {
	canSeeAll: boolean
	calls: CallListItem[]
}

function formatTimestamp(ms: number): string {
	return new Date(ms).toLocaleString(undefined, {
		month: 'short',
		day: 'numeric',
		hour: 'numeric',
		minute: '2-digit',
	})
}

export default function CallListTab() {
	const router = useRouter()
	const result = undefined as CallListResult | null | undefined

	const [runNumberFilter, setRunNumberFilter] = useState('')
	const [locationFilter, setLocationFilter] = useState('')
	const [statusFilter, setStatusFilter] = useState<CallStatus | 'all'>('all')

	const filteredCalls = useMemo(() => {
		if (!result) return []
		const run = runNumberFilter.trim().toLowerCase()
		const loc = locationFilter.trim().toLowerCase()

		return result?.calls.filter((call) => {
			const matchesRun = run
				? call.runNumber.toLowerCase().includes(run)
				: true
			const matchesStatus =
				statusFilter === 'all' ? true : call.status === statusFilter
			const haystack = [call.location, call.locName, call.municipality]
				.filter(Boolean)
				.join(' ')
				.toLowerCase()
			const matchesLocation = loc ? haystack.includes(loc) : true
			return matchesRun && matchesStatus && matchesLocation
		})
	}, [result, runNumberFilter, locationFilter, statusFilter])

	if (result === undefined) {
		return (
			<div className="flex items-center justify-center py-16">
				<Spinner className="text-muted-foreground h-5 w-5" />
			</div>
		)
	}

	if (result === null) {
		return (
			<p className="text-muted-foreground py-16 text-center text-sm">
				You do not have access to the calls for this preset.
			</p>
		)
	}

	return (
		<div className="space-y-4">
			{/* Filters */}
			<div className="flex flex-col gap-3 md:flex-row md:items-center">
				<div className="relative flex-1">
					<Search className="text-muted-foreground absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2" />
					<Input
						value={runNumberFilter}
						onChange={(e) => setRunNumberFilter(e.target.value)}
						placeholder="Filter by run number…"
						className="pl-9"
						aria-label="Filter by run number"
					/>
				</div>
				<div className="relative flex-1">
					<MapPin className="text-muted-foreground absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2" />
					<Input
						value={locationFilter}
						onChange={(e) => setLocationFilter(e.target.value)}
						placeholder="Filter by location…"
						className="pl-9"
						aria-label="Filter by location"
					/>
				</div>
				<Select
					value={statusFilter}
					onValueChange={(value) =>
						setStatusFilter(value as CallStatus | 'all')
					}
				>
					<SelectTrigger
						className="md:w-44"
						aria-label="Filter by status"
					>
						<SelectValue placeholder="Status" />
					</SelectTrigger>
					<SelectContent>
						<SelectItem value="all">All statuses</SelectItem>
						{STATUS_OPTIONS.map((status) => (
							<SelectItem key={status} value={status}>
								{status}
							</SelectItem>
						))}
					</SelectContent>
				</Select>
			</div>

			<p className="text-muted-foreground text-xs">
				{result.canSeeAll
					? 'Showing all calls for this preset.'
					: 'Showing only calls you created.'}
			</p>

			{/* Results */}
			{filteredCalls.length === 0 ? (
				<div className="border-border rounded-lg border border-dashed py-16 text-center">
					<p className="text-muted-foreground text-sm">
						{result.calls.length === 0
							? 'No calls have been created yet.'
							: 'No calls match your filters.'}
					</p>
				</div>
			) : (
				<ul className="space-y-2">
					{filteredCalls.map((call) => {
						const service =
							serviceConfig[call.service as CallService]
						const ServiceIcon = service.icon
						return (
							<li key={call.id}>
								<button
									type="button"
									onClick={() =>
										router.push(
											`/calls?callId=${call.id}` as Route
										)
									}
									className="border-border bg-card hover:bg-accent flex w-full items-center gap-4 rounded-lg border p-4 text-left transition-colors"
								>
									<span
										className={`bg-muted flex h-10 w-10 shrink-0 items-center justify-center rounded-md ${service.className}`}
									>
										<ServiceIcon className="h-5 w-5" />
									</span>

									<div className="min-w-0 flex-1">
										<div className="flex items-center gap-2">
											<span className="font-semibold">
												#{call.runNumber}
											</span>
											<span className="text-muted-foreground text-xs">
												{service.label}
											</span>
										</div>
										<p className="text-muted-foreground truncate text-sm">
											<MapPin className="mr-1 inline h-3.5 w-3.5" />
											{call.location ||
												'Unknown location'}
											{call.municipality
												? `, ${call.municipality}`
												: ''}
										</p>
									</div>

									<div className="hidden flex-col items-end gap-1 sm:flex">
										<span className="text-muted-foreground flex items-center gap-1 text-xs">
											<User className="h-3.5 w-3.5" />
											{call.createdByName}
										</span>
										<span className="text-muted-foreground text-xs">
											{formatTimestamp(call.createdAt)}
										</span>
									</div>

									<Badge
										variant="outline"
										className={
											statusStyles[
												call.status as CallStatus
											]
										}
									>
										{call.status}
									</Badge>
								</button>
							</li>
						)
					})}
				</ul>
			)}
		</div>
	)
}
