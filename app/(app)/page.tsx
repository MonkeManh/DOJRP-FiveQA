'use client'

import DispatchNavbar from '@/components/dispatch-navbar'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Separator } from '@/components/ui/separator'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { useDiscordAuth } from '@/hooks/use-discord-auth'
import type {
	ResourceType,
	ResponsePrioritiesLong,
	SectionType,
} from '@/models/types'
import { PanelLeftClose, PanelLeftOpen, Phone, Radio, Send } from 'lucide-react'
import { useEffect, useState } from 'react'
import CallListTab from './call-list-tab'
import CreateCallForm from './create-call-form'
import { CollapsibleResource, SectionModal } from './resources'
import TutorialModal from './tutorial-modal'

interface CallData {
	runNumber: string
	time: string
	location: string
	callType: string
	service: 'EMS' | 'Fire' | 'Police'
	priority: ResponsePrioritiesLong
	status: 'In Progress' | 'Completed' | 'Abandoned'
}

interface UnitData {
	id: string
	name: string
	status: 'Available' | 'En Route' | 'On Scene' | 'Out of Service'
}

const calls: CallData[] = []
const units: UnitData[] = []

type DispatchTab = 'units' | 'calls' | 'dispatch' | 'map'

export default function HomePage() {
	useDiscordAuth()
	const [sidebarExpanded, setSidebarExpanded] = useState(true)
	const [expandedResources, setExpandedResources] = useState<ResourceType[]>(
		[]
	)
	const [sectionModal, setSectionModal] = useState<{
		resource: ResourceType
		section: SectionType
	} | null>(null)
	const [tabs, setTabs] = useState<DispatchTab>('units')

	const toggleResource = (resource: ResourceType) => {
		setExpandedResources((prev) =>
			prev.includes(resource)
				? prev.filter((r) => r !== resource)
				: [...prev, resource]
		)
	}

	const handleSectionClick = (
		resource: ResourceType,
		section: SectionType
	) => {
		setSectionModal({ resource, section })
	}

	function onKeyDown(e: KeyboardEvent) {
		// If U is pressed, open Units tab
		// If C is pressed, open Calls tab
		// If D or N is pressed, open Dispatch tab
		// If M is pressed, open Map tab
		if (
			e.target instanceof HTMLInputElement ||
			e.target instanceof HTMLTextAreaElement
		) {
			// Don't trigger if the user is typing in an input or textarea
			return
		}

		switch (e.key.toLowerCase()) {
			case 'u':
			case '1':
				setTabs('units')
				e.preventDefault()
				break
			case 'c':
			case '2':
				setTabs('calls')
				e.preventDefault()
				break
			case 'd':
			case 'n':
			case '3':
				setTabs('dispatch')
				e.preventDefault()
				break
			case 'm':
			case '4':
				setTabs('map')
				e.preventDefault()
				break
			case '[':
				setSidebarExpanded(false)
				e.preventDefault()
				break
			case ']':
				setSidebarExpanded(true)
				e.preventDefault()
				break
		}
	}

	useEffect(() => {
		// Set up listeners for keyInputs
		window.addEventListener('keydown', onKeyDown)

		return () => {
			window.removeEventListener('keydown', onKeyDown)
		}
	}, [])

	return (
		<main className="min-h-screen overflow-hidden">
			{/* Header */}
			<DispatchNavbar />

			{/* Main Content */}
			<div className="flex">
				{/* Sidebar */}
				<aside
					className={`border-border sticky top-14 hidden h-[calc(100vh-3.521rem)] shrink-0 border-r transition-all duration-200 lg:block ${sidebarExpanded ? 'w-64' : 'w-13'}`}
				>
					<div className="flex h-full flex-col">
						{sidebarExpanded ? (
							<ScrollArea className="flex-1">
								<div className="p-4">
									<div className="mb-4 flex items-center justify-between">
										<h2 className="text-muted-foreground text-xs font-semibold tracking-wider uppercase">
											Resources
										</h2>
										<button
											onClick={() =>
												setSidebarExpanded(false)
											}
											className="text-muted-foreground hover:bg-accent hover:text-foreground rounded-md p-1.5 transition-colors"
											aria-label="Collapse sidebar"
										>
											<PanelLeftClose className="h-4 w-4" />
										</button>
									</div>

									<div className="space-y-2">
										{(
											[
												'general',
												'ems',
												'fire',
												'police',
											] as ResourceType[]
										).map((type) => (
											<CollapsibleResource
												key={type}
												type={type}
												isExpanded={expandedResources.includes(
													type
												)}
												onToggle={() =>
													toggleResource(type)
												}
												onSectionClick={
													handleSectionClick
												}
											/>
										))}
									</div>

									<Separator className="my-6" />

									{/* <h2 className="mb-4 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
										Quick Stats
									</h2>

									<div className="space-y-3">
										<div className="rounded-lg border border-border bg-card p-3">
											<div className="flex items-center justify-between">
												<span className="text-xs text-muted-foreground">
													Available Units
												</span>
												<span className="text-status-available text-lg font-semibold">
													{availableUnits.length}
												</span>
											</div>
										</div>
										<div className="rounded-lg border border-border bg-card p-3">
											<div className="flex items-center justify-between">
												<span className="text-xs text-muted-foreground">Active Calls</span>
												<span className="text-status-busy text-lg font-semibold">
													{
														calls.filter(
															(c) => c.status === "In Progress" || c.status === "Completed"
														).length
													}
												</span>
											</div>
										</div>
										<div className="rounded-lg border border-border bg-card p-3">
											<div className="flex items-center justify-between">
												<span className="text-xs text-muted-foreground">
													Units On Scene
												</span>
												<span className="text-lg font-semibold text-fire">
													{units.filter((u) => u.status === "On Scene").length}
												</span>
											</div>
										</div>
									</div> */}
								</div>
							</ScrollArea>
						) : (
							<div className="flex justify-center pt-4">
								<button
									onClick={() => setSidebarExpanded(true)}
									className="text-muted-foreground hover:bg-accent hover:text-foreground rounded-md p-1.5 transition-colors"
									aria-label="Expand sidebar"
								>
									<PanelLeftOpen className="h-4 w-4" />
								</button>
							</div>
						)}
					</div>
				</aside>

				{/* Main Board */}
				<div className="flex-1 p-6 transition-all duration-300">
					<Tabs
						defaultValue="dispatch"
						value={tabs}
						onValueChange={(e) => setTabs(e as DispatchTab)}
						className="space-y-6"
					>
						<div className="flex items-center justify-between">
							<TabsList variant="line" className="bg-transparent">
								<TabsTrigger value="units" className="">
									<Radio className="h-4 w-4 text-blue-500" />
									Units
								</TabsTrigger>
								<TabsTrigger value="calls">
									<Phone className="h-4 w-4 text-orange-500" />
									Calls
								</TabsTrigger>
								<TabsTrigger value="dispatch">
									<Send className="h-4 w-4 text-red-500" />
									New Dispatch
								</TabsTrigger>
								{/* <TabsTrigger value="map">
									<MapPin className="h-4 w-4 text-cyan-500" />
									Map View
								</TabsTrigger> */}
							</TabsList>

							{/* Quick Stats */}
							<div className="hidden items-center gap-4 md:flex">
								<div className="flex items-center gap-2 rounded-md px-3 py-1.5">
									<span className="h-2 w-2 rounded-full bg-green-500" />
									<span className="text-muted-foreground text-sm">
										Available:
									</span>
									<span className="font-semibold">
										{
											units.filter(
												(u) => u.status === 'Available'
											).length
										}
									</span>
								</div>
								<div className="flex items-center gap-2 rounded-md px-3 py-1.5">
									<span className="h-2 w-2 rounded-full bg-red-500" />
									<span className="text-muted-foreground text-sm">
										Active Calls:
									</span>
									<span className="font-semibold">
										{
											calls.filter(
												(c) =>
													c.status === 'In Progress'
											).length
										}
									</span>
								</div>
							</div>
						</div>

						<TabsContent
							value="units"
							className="space-y-4"
						></TabsContent>
						<TabsContent value="calls" className="space-y-4">
							<CallListTab />
						</TabsContent>
						<TabsContent value="dispatch" className="space-y-4">
							<CreateCallForm />
						</TabsContent>
						{/* <TabsContent value="map" className="space-y-4"></TabsContent> */}
					</Tabs>
				</div>
			</div>

			{/* Section Modal */}
			{sectionModal && (
				<SectionModal
					resourceType={sectionModal.resource}
					sectionType={sectionModal.section}
					onClose={() => setSectionModal(null)}
				/>
			)}

			<TutorialModal />
		</main>
	)
}
