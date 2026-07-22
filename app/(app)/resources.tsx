'use client'

import { MarkdownRenderer } from '@/components/markdown-renderer'
import { Button } from '@/components/ui/button'
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogHeader,
	DialogTitle,
} from '@/components/ui/dialog'
import { ScrollArea } from '@/components/ui/scroll-area'
import { ResourceConfig } from '@/models/interfaces'
import { ResourceType, SectionType } from '@/models/types'
import {
	AlertTriangle,
	ArrowLeft,
	BookOpen,
	ChevronDown,
	ChevronRight,
	FileText,
	Flame,
	Heart,
	Loader2,
	MapIcon,
	Shield,
} from 'lucide-react'
import { type ComponentType, useState } from 'react'
import useSWR from 'swr'
import { ProtocolListModal } from './protocol-view'
import { ResponsePlanListModal } from './response-plan-view'

const colorClasses: Record<
	string,
	{ icon: string; bgFaint: string; bgSubtle: string }
> = {
	ems: {
		icon: 'text-ems',
		bgFaint: 'bg-ems/5',
		bgSubtle: 'bg-ems/20',
	},
	fire: {
		icon: 'text-fire',
		bgFaint: 'bg-fire/5',
		bgSubtle: 'bg-fire/20',
	},
	police: {
		icon: 'text-police',
		bgFaint: 'bg-police/5',
		bgSubtle: 'bg-police/20',
	},
	'muted-foreground': {
		icon: 'text-muted-foreground',
		bgFaint: 'bg-muted-foreground/5',
		bgSubtle: 'bg-muted-foreground/20',
	},
}

const sidebarResourceConfig: Record<ResourceType, ResourceConfig> = {
	ems: {
		title: 'EMS',
		icon: Heart,
		color: 'ems',
		sections: [
			{ label: 'Protocols', type: 'protocols' },
			{ label: 'Response Plans', type: 'response-plans' },
			{ label: 'Guides', type: 'guides' },
		],
	},
	fire: {
		title: 'Fire',
		icon: Flame,
		color: 'fire',
		sections: [
			{ label: 'Protocols', type: 'protocols' },
			{ label: 'Response Plans', type: 'response-plans' },
			{ label: 'Guides', type: 'guides' },
		],
	},
	police: {
		title: 'Police',
		icon: Shield,
		color: 'police',
		sections: [
			{ label: 'Protocols', type: 'protocols' },
			{ label: 'Response Plans', type: 'response-plans' },
			{ label: 'Guides', type: 'guides' },
		],
	},
	general: {
		title: 'General',
		icon: FileText,
		color: 'muted-foreground',
		sections: [
			{ label: 'Locations', type: 'locations' },
			{ label: 'Guides', type: 'guides' },
		],
	},
}

export function CollapsibleResource({
	type,
	isExpanded,
	onToggle,
	onSectionClick,
}: {
	type: ResourceType
	isExpanded: boolean
	onToggle: () => void
	onSectionClick: (resourceType: ResourceType, section: SectionType) => void
}) {
	const config = sidebarResourceConfig[type]
	const Icon = config.icon

	return (
		<div className="border-border bg-card overflow-hidden rounded-lg border">
			<button
				onClick={onToggle}
				className="hover:bg-accent flex w-full items-center gap-3 px-4 py-3 text-sm font-medium transition-all"
			>
				<div
					className={`flex h-8 w-8 items-center justify-center rounded-md ${colorClasses[config.color].bgSubtle}`}
				>
					<Icon
						className={`h-4 w-4 ${colorClasses[config.color].icon}`}
					/>
				</div>
				<span>{config.title}</span>
				<ChevronDown
					className={`text-muted-foreground ml-auto h-4 w-4 transition-transform ${isExpanded ? 'rotate-180' : ''}`}
				/>
			</button>

			{isExpanded && (
				<div className="border-border bg-background/50 border-t">
					{config.sections.map((section) => (
						<button
							key={section.type}
							onClick={() => onSectionClick(type, section.type)}
							className="text-foreground/80 hover:bg-accent hover:text-foreground flex w-full items-center justify-between px-4 py-2.5 text-sm transition-colors"
						>
							<span className="pl-11">{section.label}</span>
							<ChevronRight className="text-muted-foreground h-4 w-4" />
						</button>
					))}
				</div>
			)}
		</div>
	)
}

// Resource data for modals
interface ResourceItem {
	name: string
	code: string
	slug?: string
}

interface ResourceSection {
	title: string
	icon: ComponentType<{ className?: string }>
	items: ResourceItem[]
}

interface ResourceDataEntry {
	title: string
	icon: ComponentType<{ className?: string }>
	color: string
	sections: ResourceSection[]
}

const resourceData: Record<ResourceType, ResourceDataEntry> = {
	ems: {
		title: 'EMS',
		icon: Heart,
		color: 'ems',
		sections: [
			{
				title: 'Protocols',
				icon: FileText,
				items: [
					{ name: 'Cardiac Arrest Protocol', code: 'EMS-P-001' },
					{ name: 'Trauma Assessment', code: 'EMS-P-002' },
					{ name: 'Pediatric Emergency', code: 'EMS-P-003' },
					{ name: 'Stroke Protocol', code: 'EMS-P-004' },
					{ name: 'Respiratory Distress', code: 'EMS-P-005' },
					{
						name: 'Allergic Reaction/Anaphylaxis',
						code: 'EMS-P-006',
					},
				],
			},
			{
				title: 'Response Plans',
				icon: AlertTriangle,
				items: [
					{ name: 'Mass Casualty Incident', code: 'EMS-RP-001' },
					{ name: 'Pandemic Response', code: 'EMS-RP-002' },
					{ name: 'Hazmat Medical Support', code: 'EMS-RP-003' },
					{ name: 'Multi-Agency Coordination', code: 'EMS-RP-004' },
				],
			},
			{
				title: 'Guides',
				icon: BookOpen,
				items: [
					{
						name: 'Case Entry',
						code: 'GUIDE-01',
						slug: 'case-entry',
					},
					{
						name: 'Key Questions',
						code: 'GUIDE-02',
						slug: 'key-questions',
					},
					{
						name: 'Tools and Diagnostics',
						code: 'GUIDE-03',
						slug: 'tools',
					},
					{
						name: 'Code Selection',
						code: 'GUIDE-04',
						slug: 'code-send',
					},
					{ name: 'PDIs and CEI', code: 'GUIDE-05', slug: 'pdi-cei' },
					{
						name: 'Dispatch Life Support (DLS)',
						code: 'GUIDE-06',
						slug: 'dls',
					},
				],
			},
		],
	},
	fire: {
		title: 'Fire',
		icon: Flame,
		color: 'fire',
		sections: [
			{
				title: 'Protocols',
				icon: FileText,
				items: [
					{ name: 'Structure Fire Response', code: 'FIRE-P-001' },
					{ name: 'Hazmat Procedures', code: 'FIRE-P-002' },
					{ name: 'Vehicle Extrication', code: 'FIRE-P-003' },
					{ name: 'Wildland Fire Operations', code: 'FIRE-P-004' },
					{ name: 'High-Rise Operations', code: 'FIRE-P-005' },
					{ name: 'Water Rescue', code: 'FIRE-P-006' },
				],
			},
			{
				title: 'Response Plans',
				icon: AlertTriangle,
				items: [
					{ name: 'Multi-Alarm Response', code: 'FIRE-RP-001' },
					{ name: 'Evacuation Procedures', code: 'FIRE-RP-002' },
					{ name: 'Mutual Aid Coordination', code: 'FIRE-RP-003' },
					{ name: 'Airport Emergency', code: 'FIRE-RP-004' },
				],
			},
			{
				title: 'Guides',
				icon: BookOpen,
				items: [
					{ name: 'Hydrant Locations', code: 'FIRE-G-001' },
					{ name: 'Building Pre-Plans', code: 'FIRE-G-002' },
					{ name: 'Apparatus Specifications', code: 'FIRE-G-003' },
					{ name: 'Hazmat Reference', code: 'FIRE-G-004' },
				],
			},
		],
	},
	police: {
		title: 'Police',
		icon: Shield,
		color: 'police',
		sections: [
			{
				title: 'Protocols',
				icon: FileText,
				items: [
					{ name: 'Active Shooter Response', code: 'PD-P-001' },
					{ name: 'Domestic Violence Protocol', code: 'PD-P-002' },
					{ name: 'Pursuit Policy', code: 'PD-P-003' },
					{ name: 'Missing Person Protocol', code: 'PD-P-004' },
					{ name: 'Use of Force Guidelines', code: 'PD-P-005' },
					{ name: 'Mental Health Crisis', code: 'PD-P-006' },
				],
			},
			{
				title: 'Response Plans',
				icon: AlertTriangle,
				items: [
					{ name: 'Civil Disturbance', code: 'PD-RP-001' },
					{ name: 'Dignitary Protection', code: 'PD-RP-002' },
					{ name: 'Hostage Situation', code: 'PD-RP-003' },
					{ name: 'Large Event Security', code: 'PD-RP-004' },
				],
			},
			{
				title: 'Guides',
				icon: BookOpen,
				items: [
					{ name: 'Warrant Lookup Guide', code: 'PD-G-001' },
					{ name: 'Beat Map Reference', code: 'PD-G-002' },
					{ name: 'Radio Codes', code: 'PD-G-003' },
					{ name: 'Evidence Collection', code: 'PD-G-004' },
				],
			},
		],
	},
	general: {
		title: 'General',
		icon: FileText,
		color: 'muted-foreground',
		sections: [
			{
				title: 'Locations',
				icon: MapIcon,
				items: [
					{ name: 'Station Locations', code: 'GEN-L-001' },
					{ name: 'Hospital Directory', code: 'GEN-L-002' },
					{ name: 'Jurisdiction Map', code: 'GEN-L-003' },
					{ name: 'Shelter Locations', code: 'GEN-L-004' },
					{ name: 'Utility Company Contacts', code: 'GEN-L-005' },
				],
			},
			{
				title: 'Guides',
				icon: BookOpen,
				items: [
					{
						name: 'Call Creation',
						code: 'GUIDE-01',
						slug: 'call-creation',
					},
					{ name: 'CIDS', code: 'GUIDE-02', slug: 'cids' },
				],
			},
		],
	},
}

// Fetcher for SWR - guide content is bundled as static markdown files
// under public/guides (no server/API routes exist in this static-export app).
const textFetcher = (url: string) =>
	fetch(url).then((res) => {
		if (!res.ok) throw new Error(`Failed to fetch ${url}`)
		return res.text()
	})

// Guide content modal - displays markdown content
export function GuideModal({
	category,
	slug,
	guideName,
	onClose,
	onBack,
}: {
	category: string
	slug: string
	guideName: string
	onClose: () => void
	onBack: () => void
}) {
	const { data, isLoading, error } = useSWR(
		`/guides/${category}/${slug}.md`,
		textFetcher,
		{ keepPreviousData: true }
	)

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
						<div>
							<DialogTitle className="text-lg">
								{guideName}
							</DialogTitle>
							<DialogDescription>
								{category.charAt(0).toUpperCase() +
									category.slice(1)}{' '}
								Guide
							</DialogDescription>
						</div>
					</div>
				</DialogHeader>

				<div className="min-h-0 flex-1 overflow-y-auto">
					<div className="p-6">
						{isLoading && (
							<div className="flex items-center justify-center py-12">
								<Loader2 className="text-muted-foreground h-8 w-8 animate-spin" />
							</div>
						)}
						{error && (
							<div className="text-muted-foreground py-12 text-center">
								Failed to load guide content
							</div>
						)}
						{data && <MarkdownRenderer content={data} />}
					</div>
				</div>
			</DialogContent>
		</Dialog>
	)
}

export function SectionModal({
	resourceType,
	sectionType,
	onClose,
}: {
	resourceType: ResourceType
	sectionType: SectionType
	onClose: () => void
}) {
	const [selectedGuide, setSelectedGuide] = useState<{
		category: string
		slug: string
		name: string
	} | null>(null)

	// EMS protocols and response plans are backed by real data and have their
	// own searchable/paginated viewers. Default to the data folder today;
	// preset-owned custom plans/protocols (from Convex) can be layered in later.
	if (resourceType === 'ems' && sectionType === 'protocols') {
		return <ProtocolListModal onClose={onClose} />
	}
	if (resourceType === 'ems' && sectionType === 'response-plans') {
		return <ResponsePlanListModal onClose={onClose} />
	}

	const data = resourceData[resourceType]
	const Icon = data.icon
	const section = data.sections.find(
		(s) =>
			s.title.toLowerCase().replace(' ', '-') === sectionType ||
			(sectionType === 'protocols' && s.title === 'Protocols') ||
			(sectionType === 'response-plans' &&
				s.title === 'Response Plans') ||
			(sectionType === 'guides' && s.title === 'Guides') ||
			(sectionType === 'locations' && s.title === 'Locations')
	)

	if (!section) return null

	const SectionIcon = section.icon
	const sectionLabel = section.title

	// If a guide is selected, show the guide modal
	if (selectedGuide) {
		return (
			<GuideModal
				category={selectedGuide.category}
				slug={selectedGuide.slug}
				guideName={selectedGuide.name}
				onClose={onClose}
				onBack={() => setSelectedGuide(null)}
			/>
		)
	}

	const handleItemClick = (item: {
		name: string
		code: string
		slug?: string
	}) => {
		// Only handle guides that have a slug (real markdown content)
		if (item.slug && sectionType === 'guides') {
			setSelectedGuide({
				category: resourceType,
				slug: item.slug,
				name: item.name,
			})
		}
	}

	return (
		<Dialog open onOpenChange={(open) => !open && onClose()}>
			<DialogContent className="border-border bg-card max-h-[85vh] max-w-2xl gap-0 p-0">
				<DialogHeader
					className={`border-border border-b px-6 py-4 ${colorClasses[data.color].bgFaint}`}
				>
					<DialogTitle className="flex items-center gap-3 text-lg">
						<div
							className={`flex h-9 w-9 items-center justify-center rounded-lg ${colorClasses[data.color].bgSubtle}`}
						>
							<Icon
								className={`h-5 w-5 ${colorClasses[data.color].icon}`}
							/>
						</div>
						{data.title} - {sectionLabel}
					</DialogTitle>
					<DialogDescription>
						{sectionLabel} for {data.title.toLowerCase()} operations
					</DialogDescription>
				</DialogHeader>

				<ScrollArea className="max-h-[60vh]">
					<div className="p-6">
						<div className="mb-4 flex items-center gap-2">
							<SectionIcon className="text-muted-foreground h-4 w-4" />
							<h3 className="text-muted-foreground text-sm font-semibold tracking-wider uppercase">
								{sectionLabel}
							</h3>
						</div>
						<div className="grid gap-2">
							{section.items.map((item, itemIdx) => (
								<button
									key={itemIdx}
									onClick={() => handleItemClick(item)}
									className={`border-border bg-background/50 hover:bg-accent flex w-full items-center justify-between rounded-lg border px-4 py-3 text-left transition-colors ${
										item.slug
											? 'cursor-pointer'
											: 'cursor-default opacity-60'
									}`}
									disabled={
										!item.slug && sectionType === 'guides'
									}
								>
									<span className="text-sm font-medium">
										{item.name}
									</span>
									<span className="text-muted-foreground font-mono text-xs">
										{item.code}
									</span>
								</button>
							))}
						</div>
					</div>
				</ScrollArea>
			</DialogContent>
		</Dialog>
	)
}
