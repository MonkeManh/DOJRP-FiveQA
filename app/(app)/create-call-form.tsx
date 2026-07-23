import { Button } from '@/components/ui/button'
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from '@/components/ui/card'
import { Field, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from '@/components/ui/select'
import { Separator } from '@/components/ui/separator'
import { Switch } from '@/components/ui/switch'
import { createCall } from '@/lib/calls'
import { handleInputKeydown, handleKeyDown } from '@/lib/domUtils'
import {
	buildSearchIndex,
	loadLocations,
	searchLocations,
	type LocationEntry,
	type LocationSearchIndex,
	type LocationType,
	type SavedLocInfo,
} from '@/lib/locations'
import {
	Ambulance,
	ChevronDown,
	ChevronUp,
	Flame,
	Send,
	Shield,
	XCircle,
} from 'lucide-react'
import type { Route } from 'next'
import { useRouter } from 'next/navigation'
import { useEffect, useMemo, useRef, useState } from 'react'
import { toast } from 'sonner'

export function formatPhoneNumber(
	value: string,
	onComplete?: () => void
): string {
	const digits = value.replace(/\D/g, '')

	const truncatedDigits = digits.slice(0, 10)

	if (truncatedDigits.length === 10 && onComplete) {
		setTimeout(onComplete, 0)
	}

	if (truncatedDigits.length <= 3) {
		return truncatedDigits
	} else if (truncatedDigits.length <= 6) {
		return `(${truncatedDigits.slice(0, 3)}) ${truncatedDigits.slice(3)}`
	} else {
		return `(${truncatedDigits.slice(0, 3)}) ${truncatedDigits.slice(
			3,
			6
		)}-${truncatedDigits.slice(6, 10)}`
	}
}

interface Dispatch {
	location: string
	municipality: string
	municipalityType: string
	building: string
	floor: string
	aptUnit: string
	crossStreets: string
	locName: string
	description: string
	notes: string
	callerNumber: string
	callerName: string
	isLocalCaller: boolean
	isCallTransfer: boolean
	isReferral: boolean
	isSavedLocation: boolean
	savedLocationId: string | null
	savedLocInfo: SavedLocInfo | null
	locationType: LocationType | null
	service: 'Police' | 'Fire' | 'EMS' | null
}

export default function CreateCallForm() {
	const router = useRouter()
	const [newDispatch, setNewDispatch] = useState<Dispatch>({
		location: '',
		municipality: '',
		municipalityType: '',
		building: '',
		floor: '',
		aptUnit: '',
		crossStreets: '',
		locName: '',
		description: '',
		notes: '',
		callerNumber: '',
		callerName: '',
		isLocalCaller: false,
		isCallTransfer: false,
		isReferral: false,
		isSavedLocation: false,
		savedLocationId: null,
		savedLocInfo: null,
		locationType: null,
		service: null,
	})
	const locationRef = useRef<HTMLInputElement>(null)
	const dropdownListRef = useRef<HTMLDivElement>(null)
	const municipalityRef = useRef<HTMLButtonElement>(null)
	const municipalityTypeRef = useRef<HTMLButtonElement>(null)
	const buildingRef = useRef<HTMLInputElement>(null)
	const floorRef = useRef<HTMLInputElement>(null)
	const aptUnitRef = useRef<HTMLInputElement>(null)
	const crossStreetsRef = useRef<HTMLInputElement>(null)
	const locNameRef = useRef<HTMLInputElement>(null)
	const descriptionRef = useRef<HTMLInputElement>(null)
	const notesRef = useRef<HTMLInputElement>(null)
	const callerNumberRef = useRef<HTMLInputElement>(null)
	const callerNameRef = useRef<HTMLInputElement>(null)
	const localCallerRef = useRef<HTMLButtonElement>(null)
	const callTransferRef = useRef<HTMLButtonElement>(null)
	const callReferralRef = useRef<HTMLButtonElement>(null)
	const serviceRef = useRef<HTMLButtonElement>(null)
	const createCallButtonRef = useRef<HTMLButtonElement>(null)
	// Timestamp of the first keystroke entered into the form (call creation analytics)
	const firstKeystrokeTimeRef = useRef<number | null>(null)
	const [locationDropdownOpen, setLocationDropdownOpen] = useState(false)
	const [highlightedIndex, setHighlightedIndex] = useState(-1)
	const [isSubmitting, setIsSubmitting] = useState(false)
	const [serviceSelectOpen, setServiceSelectOpen] = useState(false)
	const [cidsOpen, setCidsOpen] = useState(false)
	const [locations, setLocations] = useState<LocationEntry[]>([])
	const [locationSearchIndex, setLocationSearchIndex] =
		useState<LocationSearchIndex | null>(null)
	const [, setLocationsLoading] = useState(true)

	useEffect(() => {
		let cancelled = false
		loadLocations().then((entries) => {
			if (cancelled) return
			setLocations(entries)
			setLocationSearchIndex(buildSearchIndex(entries))
			setLocationsLoading(false)
		})
		return () => {
			cancelled = true
		}
	}, [])

	function clearDispatchForm() {
		firstKeystrokeTimeRef.current = null
		setNewDispatch({
			location: '',
			municipality: '',
			municipalityType: '',
			building: '',
			floor: '',
			aptUnit: '',
			crossStreets: '',
			locName: '',
			description: '',
			notes: '',
			callerNumber: '',
			callerName: '',
			isLocalCaller: false,
			isCallTransfer: false,
			isReferral: false,
			isSavedLocation: false,
			savedLocationId: null,
			savedLocInfo: null,
			locationType: null,
			service: null,
		})
	}

	async function handleCreateDispatch() {
		if (!newDispatch.location || !newDispatch.service) return

		setIsSubmitting(true)
		try {
			const runNumber = await createCall({
				location: newDispatch.location,
				municipality: newDispatch.municipality,
				municipalityType: newDispatch.municipalityType,
				building: newDispatch.building,
				floor: newDispatch.floor,
				aptUnit: newDispatch.aptUnit,
				crossStreets: newDispatch.crossStreets,
				locName: newDispatch.locName,
				description: newDispatch.description,
				notes: newDispatch.notes,
				callerNumber: newDispatch.callerNumber,
				callerName: newDispatch.callerName,
				isLocalCaller: newDispatch.isLocalCaller,
				isCallTransfer: newDispatch.isCallTransfer,
				isReferral: newDispatch.isReferral,
				isSavedLocation: newDispatch.isSavedLocation,
				savedLocationId: newDispatch.savedLocationId,
				locationType: newDispatch.locationType,
				service: newDispatch.service,
			})
			toast.success('Call created.')
			router.push(
				`/call?runNumber=${encodeURIComponent(runNumber)}` as Route
			)
		} catch (err) {
			setIsSubmitting(false)
			toast.error(
				err instanceof Error ? err.message : 'Failed to create call.'
			)
		}
	}

	const filteredLocations = useMemo(() => {
		if (!locationSearchIndex || newDispatch.location.length < 2) return []
		return searchLocations(
			locationSearchIndex,
			locations,
			newDispatch.location
		)
	}, [locationSearchIndex, locations, newDispatch.location])

	const municipalities = useMemo(
		() =>
			[
				...new Set(
					locations.map((loc) => loc.municipality).filter(Boolean)
				),
			].sort(),
		[locations]
	)
	const municipalityTypes = useMemo(
		() =>
			[
				...new Set(
					locations.map((loc) => loc.municipalityType).filter(Boolean)
				),
			].sort(),
		[locations]
	)

	function selectLocation(loc: LocationEntry) {
		setNewDispatch((prev) => ({
			...prev,
			location: loc.address,
			municipality: loc.municipality,
			municipalityType: loc.municipalityType,
			building: '',
			floor: '',
			aptUnit: '',
			crossStreets: loc.crossStreets ?? '',
			locName: loc.locName ?? '',
			isSavedLocation: true,
			savedLocationId: loc.id,
			savedLocInfo: loc.savedLocInfo,
			locationType: loc.type,
			notes: [
				`Zip: ${loc.savedLocInfo.zipCode}`,
				`Hydrant Area: ${loc.savedLocInfo.hydrantArea ? 'Yes' : 'No'}`,
				`CIDS: ${loc.savedLocInfo.cidsAvailable ? 'Available' : 'Unavailable'}`,
				loc.savedLocInfo.fireBox
					? `Fire Box: ${loc.savedLocInfo.fireBox}`
					: null,
			]
				.filter(Boolean)
				.join(' | '),
		}))
		setLocationDropdownOpen(false)
		setHighlightedIndex(-1)
		callerNumberRef.current?.focus()
	}

	useEffect(() => {
		if (highlightedIndex >= 0 && dropdownListRef.current) {
			const item = dropdownListRef.current.children[
				highlightedIndex
			] as HTMLElement
			item?.scrollIntoView({ block: 'nearest' })
		}
	}, [highlightedIndex])

	useEffect(() => {
		const handleKeyDown = (event: KeyboardEvent) => {
			const activeElement = document.activeElement as HTMLElement | null

			if (event.key.toLocaleLowerCase() === 'escape') {
				// Unfocus any active element
				if (activeElement) {
					activeElement.blur()
				}
			}

			// Ignore if typing in an input, textarea, or contenteditable
			if (
				activeElement &&
				(activeElement.tagName === 'INPUT' ||
					activeElement.tagName === 'TEXTAREA' ||
					activeElement.isContentEditable ||
					activeElement.tagName === 'SELECT')
			) {
				return
			}

			switch (event.key.toLowerCase()) {
				case 'p':
					event.preventDefault()
					setNewDispatch((prev) => ({ ...prev, service: 'Police' }))
					setServiceSelectOpen(false)
					if (newDispatch.location) {
						setTimeout(() => {
							createCallButtonRef.current?.focus()
						}, 50)
					} else {
						locationRef.current?.focus()
					}
					break

				case 'f':
					event.preventDefault()
					setNewDispatch((prev) => ({ ...prev, service: 'Fire' }))
					setServiceSelectOpen(false)
					if (newDispatch.location) {
						setTimeout(() => {
							createCallButtonRef.current?.focus()
						}, 50)
					} else {
						locationRef.current?.focus()
					}
					break

				case 'e':
					event.preventDefault()
					setNewDispatch((prev) => ({ ...prev, service: 'EMS' }))
					setServiceSelectOpen(false)
					if (newDispatch.location) {
						setTimeout(() => {
							createCallButtonRef.current?.focus()
						}, 50)
					} else {
						locationRef.current?.focus()
					}
					break
			}
		}

		window.addEventListener('keydown', handleKeyDown)

		return () => {
			window.removeEventListener('keydown', handleKeyDown)
		}
	}, [newDispatch.location, newDispatch.service, setNewDispatch])

	return (
		<Card
			className="border-border bg-card"
			onKeyDownCapture={() => {
				if (firstKeystrokeTimeRef.current === null) {
					firstKeystrokeTimeRef.current = Date.now()
				}
			}}
		>
			<CardHeader>
				<CardTitle>Create New Call</CardTitle>
				<CardDescription>
					Enter call details to create a new dispatch record.
				</CardDescription>
			</CardHeader>
			<CardContent className="space-y-6">
				{/* Location Section */}
				<div className="space-y-3">
					<Field>
						<FieldLabel>Location / Address</FieldLabel>
						<div className="relative">
							<Input
								value={newDispatch.location}
								onChange={(e) => {
									setNewDispatch({
										...newDispatch,
										location: e.target.value,
									})
									setLocationDropdownOpen(true)
									setHighlightedIndex(-1)
								}}
								className="border-border bg-background"
								autoFocus
								onFocus={() =>
									setLocationDropdownOpen(
										newDispatch.location.length >= 2
									)
								}
								onBlur={() =>
									setTimeout(
										() => setLocationDropdownOpen(false),
										150
									)
								}
								onKeyDown={(e) => {
									if (e.key === 'ArrowDown') {
										e.preventDefault()
										if (filteredLocations.length > 0) {
											if (
												!locationDropdownOpen &&
												newDispatch.location.length >= 2
											)
												setLocationDropdownOpen(true)
											setHighlightedIndex((prev) =>
												Math.min(
													prev + 1,
													filteredLocations.length - 1
												)
											)
										} else {
											municipalityRef.current?.focus()
										}
									} else if (e.key === 'ArrowUp') {
										e.preventDefault()
										if (locationDropdownOpen) {
											setHighlightedIndex((prev) =>
												Math.max(prev - 1, -1)
											)
										}
									} else if (
										e.key === 'Enter' &&
										locationDropdownOpen &&
										highlightedIndex >= 0
									) {
										e.preventDefault()
										selectLocation(
											filteredLocations[highlightedIndex]
										)
										callerNumberRef.current?.focus()
									} else if (
										e.key === 'Escape' &&
										locationDropdownOpen
									) {
										e.preventDefault()
										setLocationDropdownOpen(false)
										setHighlightedIndex(-1)
									} else if (
										e.key === 'ArrowRight' &&
										locationDropdownOpen &&
										highlightedIndex >= 0
									) {
										e.preventDefault()
										selectLocation(
											filteredLocations[highlightedIndex]
										)
										callerNumberRef.current?.focus()
									} else {
										handleInputKeydown(e, () =>
											municipalityRef.current?.click()
										)
									}
								}}
								ref={locationRef}
								disabled={isSubmitting}
							/>
							{locationDropdownOpen && (
								<div
									ref={dropdownListRef}
									className="border-border bg-background absolute top-full right-0 left-0 z-50 mt-1 max-h-70 overflow-y-auto rounded-md border shadow-lg"
								>
									{filteredLocations.length > 0 ? (
										filteredLocations.map((loc, index) => (
											<div
												key={loc.id}
												onMouseDown={(e) =>
													e.preventDefault()
												}
												onClick={() =>
													selectLocation(loc)
												}
												className={`flex cursor-pointer items-start justify-between gap-2 px-3 py-2.5 transition-colors ${
													highlightedIndex === index
														? 'bg-accent text-accent-foreground'
														: 'hover:bg-accent/50'
												}`}
											>
												<div>
													<div className="text-sm font-medium">
														{loc.locName ||
															loc.address}
													</div>
													<div className="text-muted-foreground text-xs">
														{loc.locName
															? `${loc.address} `
															: ''}
														{loc.crossStreets
															? `(${loc.crossStreets})`
															: `${loc.municipality}, ${loc.municipalityType}`}
													</div>
												</div>
												{loc.savedLocInfo
													.cidsAvailable && (
													<span
														className="mt-1 h-2 w-2 shrink-0 rounded-full bg-amber-500"
														title="CIDS Available"
													/>
												)}
											</div>
										))
									) : (
										<div className="text-muted-foreground px-3 py-3 text-sm">
											No locations found
										</div>
									)}
								</div>
							)}
						</div>
					</Field>

					<div className="grid gap-4 sm:grid-cols-2">
						<Field>
							<FieldLabel>Municipality</FieldLabel>
							<Select
								value={newDispatch.municipality}
								onValueChange={(v) => {
									setNewDispatch({
										...newDispatch,
										municipality: v,
									})
									setTimeout(
										() => buildingRef.current?.focus(),
										50
									)
								}}
							>
								<SelectTrigger
									className="border-border bg-background"
									ref={municipalityRef}
									disabled={
										newDispatch.isSavedLocation ||
										isSubmitting
									}
									onKeyDown={(e) => {
										if (e.key === 'ArrowUp') {
											locationRef.current?.focus()
											e.preventDefault()
										} else if (e.key === 'ArrowDown') {
											buildingRef.current?.focus()
											e.preventDefault()
										} else {
											handleKeyDown(e)
										}
									}}
								>
									<SelectValue />
								</SelectTrigger>
								<SelectContent>
									{municipalities.map((muni) => (
										<SelectItem
											key={muni}
											value={muni}
											onKeyDown={(e) => handleKeyDown(e)}
										>
											{muni}
										</SelectItem>
									))}
								</SelectContent>
							</Select>
						</Field>
						<Field>
							<FieldLabel>Municipality Type</FieldLabel>
							<Select
								value={newDispatch.municipalityType}
								onValueChange={(v) =>
									setNewDispatch({
										...newDispatch,
										municipalityType: v,
									})
								}
							>
								<SelectTrigger
									className="border-border bg-background"
									ref={municipalityTypeRef}
									disabled={
										newDispatch.isSavedLocation ||
										isSubmitting
									}
								>
									<SelectValue />
								</SelectTrigger>
								<SelectContent>
									{municipalityTypes.map((type) => (
										<SelectItem key={type} value={type}>
											{type}
										</SelectItem>
									))}
								</SelectContent>
							</Select>
						</Field>
					</div>

					<div className="grid gap-4 sm:grid-cols-3">
						<Field>
							<FieldLabel>Building</FieldLabel>
							<Input
								value={newDispatch.building}
								onChange={(e) =>
									setNewDispatch({
										...newDispatch,
										building: e.target.value,
									})
								}
								className="border-border bg-background"
								ref={buildingRef}
								disabled={isSubmitting}
								onKeyDown={(e) => {
									if (e.key === 'ArrowUp') {
										municipalityRef.current?.click()
									} else if (e.key === 'ArrowDown') {
										if (newDispatch.isSavedLocation) {
											descriptionRef.current?.focus()
										} else {
											crossStreetsRef.current?.focus()
										}
									} else {
										handleInputKeydown(e, () =>
											floorRef.current?.focus()
										)
									}
								}}
							/>
						</Field>
						<Field>
							<FieldLabel>Floor</FieldLabel>
							<Input
								value={newDispatch.floor}
								onChange={(e) =>
									setNewDispatch({
										...newDispatch,
										floor: e.target.value,
									})
								}
								className="border-border bg-background"
								ref={floorRef}
								disabled={isSubmitting}
								onKeyDown={(e) => {
									if (e.key === 'ArrowUp') {
										municipalityRef.current?.click()
									} else if (e.key === 'ArrowDown') {
										if (newDispatch.isSavedLocation) {
											descriptionRef.current?.focus()
										} else {
											crossStreetsRef.current?.focus()
										}
									} else if (e.key === 'ArrowLeft') {
										buildingRef.current?.focus()
									} else {
										handleInputKeydown(e, () =>
											aptUnitRef.current?.focus()
										)
									}
								}}
							/>
						</Field>
						<Field>
							<FieldLabel>Apt/Unit</FieldLabel>
							<Input
								value={newDispatch.aptUnit}
								onChange={(e) =>
									setNewDispatch({
										...newDispatch,
										aptUnit: e.target.value,
									})
								}
								className="border-border bg-background"
								ref={aptUnitRef}
								disabled={isSubmitting}
								onKeyDown={(e) => {
									if (e.key === 'ArrowUp') {
										municipalityRef.current?.click()
									} else if (e.key === 'ArrowDown') {
										if (newDispatch.isSavedLocation) {
											descriptionRef.current?.focus()
										} else {
											crossStreetsRef.current?.focus()
										}
									} else if (e.key === 'ArrowLeft') {
										floorRef.current?.focus()
									} else {
										handleInputKeydown(e, () =>
											newDispatch.isSavedLocation
												? descriptionRef.current?.focus()
												: crossStreetsRef.current?.focus()
										)
									}
								}}
							/>
						</Field>
					</div>

					<Field>
						<FieldLabel>Cross Streets</FieldLabel>
						<Input
							value={newDispatch.crossStreets}
							onChange={(e) =>
								setNewDispatch({
									...newDispatch,
									crossStreets: e.target.value,
								})
							}
							readOnly={newDispatch.isSavedLocation}
							disabled={
								newDispatch.isSavedLocation || isSubmitting
							}
							className="border-border bg-background"
							ref={crossStreetsRef}
							onKeyDown={(e) => {
								if (e.key === 'ArrowUp') {
									buildingRef.current?.focus()
								} else if (e.key === 'ArrowDown') {
									if (newDispatch.isSavedLocation) {
										descriptionRef.current?.focus()
									} else {
										locNameRef.current?.focus()
									}
								} else {
									handleInputKeydown(e, () =>
										newDispatch.isSavedLocation
											? descriptionRef.current?.focus()
											: locNameRef.current?.focus()
									)
								}
							}}
						/>
					</Field>

					<div className="grid gap-4 sm:grid-cols-2">
						<Field>
							<FieldLabel>Location Name</FieldLabel>
							<Input
								value={newDispatch.locName}
								onChange={(e) =>
									setNewDispatch({
										...newDispatch,
										locName: e.target.value,
									})
								}
								readOnly={newDispatch.isSavedLocation}
								disabled={
									newDispatch.isSavedLocation || isSubmitting
								}
								className="border-border bg-background"
								ref={locNameRef}
								onKeyDown={(e) => {
									if (e.key === 'ArrowUp') {
										crossStreetsRef.current?.focus()
									} else if (e.key === 'ArrowDown') {
										notesRef.current?.focus()
									} else {
										handleInputKeydown(e, () =>
											descriptionRef.current?.focus()
										)
									}
								}}
							/>
						</Field>
						<Field>
							<FieldLabel>Description</FieldLabel>
							<Input
								value={newDispatch.description}
								onChange={(e) =>
									setNewDispatch({
										...newDispatch,
										description: e.target.value,
									})
								}
								className="border-border bg-background"
								ref={descriptionRef}
								onKeyDown={(e) => {
									if (e.key === 'ArrowUp') {
										if (newDispatch.isSavedLocation) {
											buildingRef.current?.focus()
										} else {
											crossStreetsRef.current?.focus()
										}
									} else if (e.key === 'ArrowDown') {
										if (newDispatch.isSavedLocation) {
											callerNumberRef.current?.focus()
										} else {
											notesRef.current?.focus()
										}
									} else if (e.key === 'ArrowLeft') {
										if (newDispatch.isSavedLocation) {
											locNameRef.current?.focus()
										} else {
											buildingRef.current?.focus()
										}
									} else {
										handleInputKeydown(e, () =>
											notesRef.current?.focus()
										)
									}
								}}
								disabled={isSubmitting}
							/>
						</Field>
					</div>

					<Field>
						<FieldLabel>Notes</FieldLabel>
						<Input
							value={newDispatch.notes}
							onChange={(e) =>
								setNewDispatch({
									...newDispatch,
									notes: e.target.value,
								})
							}
							readOnly={newDispatch.isSavedLocation}
							disabled={
								newDispatch.isSavedLocation || isSubmitting
							}
							className={`border-border bg-background${newDispatch.isSavedLocation ? 'text-muted-foreground cursor-default select-none' : ''}`}
							ref={notesRef}
							onKeyDown={(e) => {
								if (e.key === 'ArrowUp') {
									locNameRef.current?.focus()
								} else if (e.key === 'ArrowDown') {
									callerNumberRef.current?.focus()
								} else {
									handleInputKeydown(e, () =>
										callerNumberRef.current?.focus()
									)
								}
							}}
						/>
					</Field>

					{/* CIDS Panel */}
					{newDispatch.savedLocInfo?.cidsAvailable && (
						<div className="rounded-md border border-amber-500/40 bg-amber-500/5">
							<button
								type="button"
								onClick={() => setCidsOpen((prev) => !prev)}
								className="flex w-full items-center justify-between px-3 py-2 text-left transition-colors hover:bg-amber-500/10"
							>
								<div className="flex items-center gap-2">
									<span className="h-2 w-2 rounded-full bg-amber-500" />
									<span className="text-xs font-semibold tracking-wider text-amber-600 uppercase dark:text-amber-400">
										CIDS Available
									</span>
								</div>
								{cidsOpen ? (
									<ChevronUp className="text-muted-foreground h-3.5 w-3.5" />
								) : (
									<ChevronDown className="text-muted-foreground h-3.5 w-3.5" />
								)}
							</button>
							{cidsOpen && (
								<div className="border-t border-amber-500/20 px-3 pt-2.5 pb-3">
									<div className="mb-3 grid grid-cols-2 gap-x-4 gap-y-2 text-xs sm:grid-cols-4">
										<div>
											<p className="text-muted-foreground">
												Zip Code
											</p>
											<p className="font-medium">
												{
													newDispatch.savedLocInfo
														.zipCode
												}
											</p>
										</div>
										<div>
											<p className="text-muted-foreground">
												Hydrant Area
											</p>
											<p
												className={`font-medium ${
													newDispatch.savedLocInfo
														.hydrantArea
														? 'text-green-500'
														: 'text-muted-foreground'
												}`}
											>
												{newDispatch.savedLocInfo
													.hydrantArea
													? 'Yes'
													: 'No'}
											</p>
										</div>
										{newDispatch.savedLocInfo.fireBox && (
											<div>
												<p className="text-muted-foreground">
													Fire Box
												</p>
												<p className="font-medium">
													{
														newDispatch.savedLocInfo
															.fireBox
													}
												</p>
											</div>
										)}
									</div>
									{(() => {
										const info = newDispatch.savedLocInfo
										const cidsFields = [
											{
												label: 'FD Designation',
												value: info.cidsFdDesignation,
											},
											{
												label: 'Occupancy',
												value: info.cidsOccupancy,
											},
											{
												label: 'Bldg Height (Stories)',
												value: info.cidsBldgHeightStories,
											},
											{
												label: 'Bldg Dimensions',
												value: info.cidsBldgDimensions,
											},
											{
												label: 'Class',
												value: info.cidsClass,
											},
											{
												label: 'Class Description',
												value: info.cidsClassDescription,
											},
											{
												label: 'Hazards',
												value: info.cidsHazards,
											},
											{
												label: 'Min. Response',
												value: info.cidsMinResp,
											},
											{
												label: 'Transmitted Data',
												value: info.cidsTransmittedData,
											},
										].filter((field) => field.value)

										return cidsFields.length > 0 ? (
											<div className="grid grid-cols-2 gap-x-4 gap-y-2 rounded border border-dashed border-amber-500/30 px-3 py-2.5 text-xs sm:grid-cols-3">
												{cidsFields.map((field) => (
													<div key={field.label}>
														<p className="text-muted-foreground">
															{field.label}
														</p>
														<p className="font-medium">
															{field.value}
														</p>
													</div>
												))}
											</div>
										) : (
											<div className="text-muted-foreground rounded border border-dashed border-amber-500/30 px-3 py-2 text-xs">
												No additional CIDS record
												details available.
											</div>
										)
									})()}
								</div>
							)}
						</div>
					)}
				</div>

				<div className="grid gap-4 sm:grid-cols-2">
					<Field>
						<FieldLabel>Caller Number</FieldLabel>
						<Input
							value={newDispatch.callerNumber}
							onChange={(e) => {
								const formattedNumber = formatPhoneNumber(
									e.target.value,
									() => {
										callerNameRef.current?.focus()
									}
								)
								setNewDispatch({
									...newDispatch,
									callerNumber: formattedNumber,
								})
							}}
							className="border-border bg-background"
							ref={callerNumberRef}
							onKeyDown={(e) => {
								if (e.key === 'ArrowUp') {
									if (newDispatch.isSavedLocation) {
										descriptionRef.current?.focus()
									} else {
										notesRef.current?.focus()
									}
								} else if (e.key === 'ArrowDown') {
									serviceRef.current?.click()
								} else if (e.key.toLowerCase() === 't') {
									e.preventDefault()
									if (!newDispatch.isCallTransfer) {
										serviceRef.current?.click()
									}
									setNewDispatch((prev) => ({
										...prev,
										isCallTransfer: !prev.isCallTransfer,
										callerNumber: prev.isCallTransfer
											? ''
											: '(000) 000-0000',
										callerName: prev.isCallTransfer
											? ''
											: 'TXFR',
									}))
								} else if (e.key.toLowerCase() === 'r') {
									e.preventDefault()
									if (!newDispatch.isReferral) {
										serviceRef.current?.click()
									}
									setNewDispatch((prev) => ({
										...prev,
										isReferral: !prev.isReferral,
										callerNumber: prev.isReferral
											? ''
											: '(000) 000-0000',
										callerName: prev.isReferral
											? ''
											: 'REFERRAL',
									}))
								} else if (e.key.toLowerCase() === 'l') {
									e.preventDefault()
									setNewDispatch((prev) => ({
										...prev,
										isLocalCaller: !prev.isLocalCaller,
									}))
								} else {
									handleInputKeydown(e, () =>
										callerNameRef.current?.focus()
									)
								}
							}}
							disabled={isSubmitting}
						/>
					</Field>
					<Field>
						<FieldLabel>Caller Name</FieldLabel>
						<Input
							value={newDispatch.callerName}
							onChange={(e) =>
								setNewDispatch({
									...newDispatch,
									callerName: e.target.value,
								})
							}
							className="border-border bg-background"
							ref={callerNameRef}
							onKeyDown={(e) => {
								if (e.key === 'ArrowLeft') {
									callerNumberRef.current?.focus()
								} else if (e.key === 'ArrowUp') {
									if (newDispatch.isSavedLocation) {
										descriptionRef.current?.focus()
									} else {
										notesRef.current?.focus()
									}
								} else if (e.key === 'ArrowDown') {
									callerNameRef.current?.blur()
								} else {
									handleInputKeydown(e, () =>
										localCallerRef.current?.focus()
									)
								}
							}}
							disabled={
								newDispatch.isCallTransfer ||
								newDispatch.isReferral ||
								isSubmitting
							}
						/>
					</Field>
				</div>

				<div className="flex flex-wrap gap-6">
					<div className="flex items-center gap-3">
						<Switch
							id="localCaller"
							checked={newDispatch.isLocalCaller}
							onCheckedChange={(checked) =>
								setNewDispatch({
									...newDispatch,
									isLocalCaller: checked,
								})
							}
							ref={localCallerRef}
							onKeyDown={(e) => {
								if (e.key === 'ArrowUp') {
									callerNumberRef.current?.focus()
								} else if (e.key === 'ArrowDown') {
									serviceRef.current?.click()
								} else {
									handleKeyDown(e)
								}
							}}
							disabled={
								newDispatch.isCallTransfer ||
								newDispatch.isReferral ||
								isSubmitting
							}
						/>
						<Label
							htmlFor="localCaller"
							className="cursor-pointer text-sm"
						>
							Local Caller
						</Label>
					</div>
					<div className="flex items-center gap-3">
						<Switch
							id="callTransfer"
							checked={newDispatch.isCallTransfer}
							onCheckedChange={() => {
								if (!newDispatch.isCallTransfer) {
									serviceRef.current?.click()
								}
								setNewDispatch((prev) => ({
									...prev,
									isCallTransfer: !prev.isCallTransfer,
									callerNumber: prev.isCallTransfer
										? ''
										: '(000) 000-0000',
									callerName: prev.isCallTransfer
										? ''
										: 'TXFR',
								}))
							}}
							ref={callTransferRef}
							onKeyDown={(e) => {
								if (e.key === 'ArrowUp') {
									callerNumberRef.current?.focus()
								} else if (e.key === 'ArrowDown') {
									serviceRef.current?.click()
								} else {
									handleKeyDown(e)
								}
							}}
							disabled={
								newDispatch.isLocalCaller ||
								newDispatch.isReferral ||
								isSubmitting
							}
						/>
						<Label
							htmlFor="callTransfer"
							className="cursor-pointer text-sm"
						>
							Call Transfer
						</Label>
					</div>
					<div className="flex items-center gap-3">
						<Switch
							id="callReferral"
							checked={newDispatch.isReferral}
							onCheckedChange={() => {
								if (!newDispatch.isReferral) {
									serviceRef.current?.click()
								}
								setNewDispatch((prev) => ({
									...prev,
									isReferral: !prev.isReferral,
									callerNumber: prev.isReferral
										? ''
										: '(000) 000-0000',
									callerName: prev.isReferral
										? ''
										: 'REFERRAL',
								}))
							}}
							ref={callReferralRef}
							onKeyDown={(e) => {
								if (e.key === 'ArrowUp') {
									callerNumberRef.current?.focus()
								} else if (e.key === 'ArrowDown') {
									serviceRef.current?.click()
								} else {
									handleKeyDown(e)
								}
							}}
							disabled={
								newDispatch.isLocalCaller ||
								newDispatch.isCallTransfer ||
								isSubmitting
							}
						/>
						<Label
							htmlFor="callReferral"
							className="cursor-pointer text-sm"
						>
							Call Referral
						</Label>
					</div>
				</div>

				<Separator />

				{/* Service Selection */}
				<div className="space-y-4">
					<h3 className="text-muted-foreground text-sm font-semibold tracking-wider uppercase">
						Primary Service
					</h3>

					<Select
						open={serviceSelectOpen}
						onOpenChange={setServiceSelectOpen}
						value={newDispatch.service ?? ''}
						onValueChange={(value) => {
							setNewDispatch({
								...newDispatch,
								service: value as 'Police' | 'Fire' | 'EMS',
							})
							setTimeout(
								() => createCallButtonRef.current?.focus(),
								50
							)
						}}
					>
						<SelectTrigger
							className="w-full"
							onKeyDown={(e) => {
								if (e.key === 'ArrowUp') {
									callerNameRef.current?.focus()
								} else if (e.key === 'ArrowDown') {
									e.preventDefault()
									createCallButtonRef.current?.focus()
								} else {
									handleKeyDown(e)
								}
							}}
							ref={serviceRef}
						>
							<SelectValue
								placeholder="Select a service"
								onKeyDown={(e) => e.preventDefault()}
							>
								{newDispatch.service && (
									<div className="flex items-center gap-2">
										{newDispatch.service === 'Police' && (
											<>
												<div className="bg-police/20 flex h-6 w-6 items-center justify-center rounded-md">
													<Shield className="text-police h-3.5 w-3.5" />
												</div>
												<span>Police</span>
											</>
										)}
										{newDispatch.service === 'Fire' && (
											<>
												<div className="bg-fire/20 flex h-6 w-6 items-center justify-center rounded-md">
													<Flame className="text-fire h-3.5 w-3.5" />
												</div>
												<span>Fire</span>
											</>
										)}
										{newDispatch.service === 'EMS' && (
											<>
												<div className="bg-ems/20 flex h-6 w-6 items-center justify-center rounded-md">
													<Ambulance className="text-ems h-3.5 w-3.5" />
												</div>
												<span>EMS</span>
											</>
										)}
									</div>
								)}
							</SelectValue>
						</SelectTrigger>
						<SelectContent>
							<SelectItem
								value="Police"
								onKeyDown={(e) => {
									e.preventDefault()
									handleKeyDown(e)
								}}
							>
								<div className="flex items-center gap-2">
									<div className="bg-police/20 flex h-6 w-6 items-center justify-center rounded-md">
										<Shield className="text-police h-3.5 w-3.5" />
									</div>
									<span>Police</span>
								</div>
							</SelectItem>
							<SelectItem
								value="Fire"
								onKeyDown={(e) => {
									e.preventDefault()
									handleKeyDown(e)
								}}
							>
								<div className="flex items-center gap-2">
									<div className="bg-fire/20 flex h-6 w-6 items-center justify-center rounded-md">
										<Flame className="text-fire h-3.5 w-3.5" />
									</div>
									<span>Fire</span>
								</div>
							</SelectItem>
							<SelectItem
								value="EMS"
								onKeyDown={(e) => {
									e.preventDefault()
									handleKeyDown(e)
								}}
							>
								<div className="flex items-center gap-2">
									<div className="bg-ems/20 flex h-6 w-6 items-center justify-center rounded-md">
										<Ambulance className="text-ems h-3.5 w-3.5" />
									</div>
									<span>EMS</span>
								</div>
							</SelectItem>
						</SelectContent>
					</Select>
				</div>

				<Separator />

				{/* Action Buttons */}
				<div className="flex flex-col justify-between gap-2 sm:flex-row-reverse">
					<Button
						onClick={handleCreateDispatch}
						disabled={
							!newDispatch.location ||
							!newDispatch.service ||
							isSubmitting
						}
						className="focus:ring-primary cursor-pointer focus:ring disabled:pointer-events-none disabled:opacity-50"
						ref={createCallButtonRef}
						onKeyDown={(e) => {
							if (e.key === 'ArrowUp') {
								serviceRef.current?.focus()
							} else {
								handleKeyDown(e)
							}
						}}
					>
						<Send className="mr-2 h-4 w-4" />
						Create Call
					</Button>
					<Button
						variant="destructive"
						onClick={() => {
							clearDispatchForm()
						}}
						className="cursor-pointer"
						disabled={isSubmitting}
					>
						<XCircle className="mr-2 h-4 w-4" />
						Cancel Case
					</Button>
				</div>
			</CardContent>
		</Card>
	)
}
