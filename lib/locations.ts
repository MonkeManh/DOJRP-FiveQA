import { getJurisdictionName, getJurisdictionType } from '@/lib/jurisdictions'

export type LocationType = 'postal' | 'train' | 'location' | 'intersection'

export interface SavedLocInfo {
	zipCode: string
	hydrantArea: boolean
	cidsAvailable: boolean
	fireBox: string
	cidsFdDesignation: string
	cidsOccupancy: string
	cidsBldgHeightStories: string
	cidsBldgDimensions: string
	cidsClass: string
	cidsClassDescription: string
	cidsHazards: string
	cidsMinResp: string
	cidsTransmittedData: string
}

export interface LocationEntry {
	id: string
	type: LocationType
	address: string
	municipality: string
	municipalityType: string
	locName?: string
	building?: string
	floor?: string
	aptUnit?: string
	crossStreets?: string
	// Canonical postal marker number (raw `nearest_postal`) — kept even when
	// the type's display template (location/train) doesn't surface it in
	// `address`, so it stays searchable (e.g. "430 route 14").
	postalMarker: string
	savedLocInfo: SavedLocInfo
}

interface RawLocation {
	fid?: number
	id?: number | string
	fire_box?: string
	jurisdiction?: string
	hydrant_area?: boolean
	zip_code?: number | string
	cids_availability?: string
	cids_fd_designation?: string
	cids_occupancy?: string
	cids_bldg_height_stories?: string | number
	cids_bldg_dimensions?: string
	cids_class?: string
	cids_class_description?: string
	cids_hazards?: string
	cids_minresp?: string | number
	cids_transmitted_data?: string
	postal_text?: string | number
	display_text?: string | number
	postal_number?: string | number
	nearest_postal?: number | string
	street_1?: string
	street_2?: string
}

const BRACKET_RE = /\[[^\]]*\]/g
const ASTERISK_RE = /\*/g
const WHITESPACE_RE = /\s+/g

function cleanText(value: unknown): string {
	return String(value ?? '')
		.replace(BRACKET_RE, '')
		.replace(ASTERISK_RE, '')
		.replace(WHITESPACE_RE, ' ')
		.replace(/\(\s+/g, '(')
		.replace(/\s+\)/g, ')')
		.trim()
}

// Leading digits of a cleaned string, as a number — used to detect when the
// postal marker and the street number embedded in display_text are really
// the same value written with different zero-padding.
function leadingNumber(text: string): number | null {
	const match = /^\d+/.exec(text)
	return match ? parseInt(match[0], 10) : null
}

function withAtSeparator(text: string): string {
	return text
		.replace(/\s*\/\s*/g, ' @ ')
		.replace(WHITESPACE_RE, ' ')
		.trim()
}

function classifyType(raw: RawLocation): LocationType {
	const postal = String(raw.postal_number ?? '').trim()
	const displayText = String(raw.display_text ?? '').trim()
	const postalText = String(raw.postal_text ?? '').trim()

	const postalIsNumericRange = /^\d+$/.test(postal)

	if (postalIsNumericRange) {
		return 'postal'
	} else if (/(DIVISION|RAILROAD)/i.test(displayText + ' ' + postalText)) {
		// 2) Train: text includes DIVISION or RAILROAD
		return 'train'
	} else if (postal.includes('-')) {
		// 3) Location: raw text contains a '-'
		return 'location'
	} else if (withAtSeparator(displayText).includes('@')) {
		// 4) Intersection: formatted return is "street1 @ street2"
		return 'intersection'
	}

	return 'postal'
}

// Splits a cleaned "NAME - 123 STREET" string into { locName, address }.
// The split point is the last " - " immediately preceding a digit, since
// street addresses always start with a number but business names can
// contain their own unspaced hyphens (e.g. "24-7").
const LOCATION_NAME_SPLIT_RE = /^(.+?)\s-\s(\d.*)$/

function splitLocationName(displayClean: string): {
	locName?: string
	address: string
} {
	const match = LOCATION_NAME_SPLIT_RE.exec(displayClean)
	if (!match) return { address: displayClean }
	return { locName: match[1], address: match[2] }
}

function buildCrossStreets(raw: RawLocation): string | undefined {
	const street1 = cleanText(raw.street_1)
	const street2 = cleanText(raw.street_2)
	const streets = [street1, street2].filter(Boolean).join(' / ')
	return streets || undefined
}

// postal_number frequently has the street name (and sometimes the location
// name) appended after the number, e.g. "0018 PALETO BLVD [C]" — since that
// street/name text is already present in display_text, only the leading
// numeric marker is useful to surface; using the field wholesale produces
// visibly duplicated addresses.
function extractPostalNumber(raw: RawLocation): string {
	const clean = cleanText(raw.postal_number)
	const match = /^\d+/.exec(clean)
	return match ? match[0] : ''
}

function processLocation(raw: RawLocation, index: number): LocationEntry {
	const type = classifyType(raw)
	const crossStreets = buildCrossStreets(raw)

	let address = ''
	let locName: string | undefined

	if (type === 'intersection') {
		const displayClean = withAtSeparator(cleanText(raw.display_text))
		const postalNum = extractPostalNumber(raw)
		// Skip the parenthetical when it's just the same number already
		// leading displayClean with different zero-padding (e.g. "0005" vs "005").
		const isRedundant =
			postalNum !== '' &&
			parseInt(postalNum, 10) === leadingNumber(displayClean)
		address =
			postalNum && !isRedundant
				? `${displayClean} (${postalNum})`
				: displayClean
	} else if (type === 'location') {
		// postal_number carries the canonical postal marker number (e.g.
		// "0430" vs display_text's "1030"), so prefer splitting it; fall
		// back to display_text on the entries where postal_number's tail
		// after " - " doesn't parse as a street number.
		const postalClean = withAtSeparator(cleanText(raw.postal_number))
		const postalSplit = splitLocationName(postalClean)
		if (postalSplit.locName !== undefined) {
			address = postalSplit.address
			locName = postalSplit.locName
		} else {
			const displayClean = withAtSeparator(cleanText(raw.display_text))
			const displaySplit = splitLocationName(displayClean)
			address = displaySplit.address
			locName = displaySplit.locName
		}
	} else if (type === 'train') {
		// Same raw "NAME - 123 STREET" shape as location entries, just
		// flagged via DIVISION/RAILROAD text instead.
		const displayClean = withAtSeparator(cleanText(raw.display_text))
		const split = splitLocationName(displayClean)
		address = split.address
		locName = split.locName
	} else {
		// postal (general): numeric postal marker + display text + cross streets
		const postalNum = extractPostalNumber(raw)
		const displayClean = withAtSeparator(cleanText(raw.display_text))
		// Skip the marker when it's just the same number already leading
		// displayClean with different zero-padding (e.g. "0594" vs "594").
		const isRedundant =
			postalNum !== '' &&
			parseInt(postalNum, 10) === leadingNumber(displayClean)
		address = isRedundant
			? displayClean
			: [postalNum, displayClean].filter(Boolean).join(' ')
		if (crossStreets) address += ` (${crossStreets})`
	}

	const jurisdiction = String(raw.jurisdiction ?? '').trim()
	// raw.id is not reliably unique in the source data (e.g. "4" repeats 235
	// times) — fid is nearly unique but not guaranteed either, so the array
	// index is folded in to make the key collision-proof.
	const id = `${raw.fid ?? 'x'}-${index}`

	return {
		id,
		type,
		address,
		municipality: jurisdiction ? getJurisdictionName(jurisdiction) : '',
		municipalityType: jurisdiction ? getJurisdictionType(jurisdiction) : '',
		locName,
		crossStreets,
		postalMarker:
			raw.nearest_postal !== undefined
				? String(raw.nearest_postal).trim()
				: '',
		savedLocInfo: {
			zipCode: raw.zip_code !== undefined ? String(raw.zip_code) : '',
			hydrantArea: Boolean(raw.hydrant_area),
			cidsAvailable:
				String(raw.cids_availability ?? '')
					.trim()
					.toUpperCase() === 'TRUE',
			fireBox: cleanText(raw.fire_box),
			cidsFdDesignation: cleanText(raw.cids_fd_designation),
			cidsOccupancy: cleanText(raw.cids_occupancy),
			cidsBldgHeightStories:
				raw.cids_bldg_height_stories !== undefined
					? String(raw.cids_bldg_height_stories).trim()
					: '',
			cidsBldgDimensions: cleanText(raw.cids_bldg_dimensions),
			cidsClass: cleanText(raw.cids_class),
			cidsClassDescription: cleanText(raw.cids_class_description),
			cidsHazards: cleanText(raw.cids_hazards),
			cidsMinResp:
				raw.cids_minresp !== undefined
					? String(raw.cids_minresp).trim()
					: '',
			cidsTransmittedData: cleanText(raw.cids_transmitted_data),
		},
	}
}

let locationsPromise: Promise<LocationEntry[]> | null = null

// Fetches + processes the location dataset once per session and caches the
// result — the file is ~20MB / 17k+ rows, so this must never re-run per
// keystroke or per component mount.
export function loadLocations(): Promise<LocationEntry[]> {
	if (!locationsPromise) {
		locationsPromise = fetch('/data/locations.json')
			.then((res) => res.json())
			.then((raw: RawLocation[]) => raw.map(processLocation))
	}
	return locationsPromise
}

interface SearchToken {
	word: string
	idx: number
}

export interface LocationSearchIndex {
	searchText: string[]
	tokens: SearchToken[]
}

// Builds a sorted word -> entry-index token index so lookups can binary
// search a prefix range instead of scanning every entry on each keystroke.
export function buildSearchIndex(
	entries: LocationEntry[]
): LocationSearchIndex {
	const searchText: string[] = new Array(entries.length)
	const tokens: SearchToken[] = []

	entries.forEach((entry, idx) => {
		const text = [
			entry.address,
			entry.locName,
			entry.crossStreets,
			entry.municipality,
			entry.postalMarker,
		]
			.filter(Boolean)
			.join(' ')
			.toLowerCase()
		searchText[idx] = text

		const seen = new Set<string>()
		for (const word of text.split(/[^a-z0-9]+/)) {
			if (word && !seen.has(word)) {
				seen.add(word)
				tokens.push({ word, idx })
			}
		}
	})

	tokens.sort((a, b) => (a.word < b.word ? -1 : a.word > b.word ? 1 : 0))
	return { searchText, tokens }
}

function lowerBound(tokens: SearchToken[], word: string): number {
	let lo = 0
	let hi = tokens.length
	while (lo < hi) {
		const mid = (lo + hi) >>> 1
		if (tokens[mid].word < word) lo = mid + 1
		else hi = mid
	}
	return lo
}

const MAX_CANDIDATES = 500

export function searchLocations(
	index: LocationSearchIndex,
	entries: LocationEntry[],
	query: string,
	limit = 50
): LocationEntry[] {
	const words = query.toLowerCase().trim().split(/\s+/).filter(Boolean)
	if (words.length === 0) return []

	const [first, ...rest] = words
	const start = lowerBound(index.tokens, first)
	const end = lowerBound(index.tokens, first + '￿')

	const candidateIdx = new Set<number>()
	for (let i = start; i < end && candidateIdx.size < MAX_CANDIDATES; i++) {
		candidateIdx.add(index.tokens[i].idx)
	}

	const results: LocationEntry[] = []
	for (const idx of candidateIdx) {
		if (
			rest.length === 0 ||
			rest.every((w) => index.searchText[idx].includes(w))
		) {
			results.push(entries[idx])
		}
	}

	// Locations (as opposed to intersections/postal/train entries) hide their
	// postal marker inside the name rather than the address, so when the
	// query includes that number, prefer the location it identifies over
	// other matches instead of leaving order to plain alphabetical sort.
	const queryNumbers = new Set(words.filter((w) => /^\d+$/.test(w)))
	const rank = (entry: LocationEntry) =>
		entry.type === 'location' && queryNumbers.has(entry.postalMarker)
			? 0
			: 1

	return results
		.sort((a, b) => rank(a) - rank(b) || a.address.localeCompare(b.address))
		.slice(0, limit)
}
