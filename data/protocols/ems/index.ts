import type { EmsProtocol, SubChiefComplaint } from '@/models/interfaces'
import { EMS_PROTOCOL_01 } from './1'
import { EMS_PROTOCOL_02 } from './2'
import { EMS_PROTOCOL_03 } from './3'
import { EMS_PROTOCOL_04 } from './4'
import { EMS_PROTOCOL_05 } from './5'
import { EMS_PROTOCOL_06 } from './6'

// Re-export the protocol interfaces from the canonical models location so
// existing consumers can keep importing them from the data module.
export type { EmsProtocol, SubChiefComplaint }

// Registry of every EMS protocol. Add new protocols here as they are authored.
export const EMS_PROTOCOLS: EmsProtocol[] = [
	EMS_PROTOCOL_01,
	EMS_PROTOCOL_02,
	EMS_PROTOCOL_03,
	EMS_PROTOCOL_04,
	EMS_PROTOCOL_05,
	EMS_PROTOCOL_06,
]

// Quick lookup by protocol number.
export const EMS_PROTOCOL_MAP: Record<number, EmsProtocol> =
	EMS_PROTOCOLS.reduce(
		(acc, protocol) => {
			acc[protocol.protocol] = protocol
			return acc
		},
		{} as Record<number, EmsProtocol>
	)

export function getEmsProtocol(
	protocolNumber: number
): EmsProtocol | undefined {
	return EMS_PROTOCOL_MAP[protocolNumber]
}

export interface ChiefComplaintSearchResult {
	protocol: EmsProtocol
	// Whether the protocol header itself matched the query (name/number).
	protocolMatched: boolean
	// SubChiefComplaints to render under the protocol. Each carries a flag
	// indicating whether it matched the query so the UI can highlight it.
	subChiefComplaints: Array<{
		subChiefComplaint: SubChiefComplaint
		matched: boolean
	}>
}

/**
 * Searches EMS protocols by a free-text/number query.
 *  - A numeric query matches against the protocol number.
 *  - A text query matches against the protocol name/shortName, or any of the
 *    protocol's subChiefComplaint names/displays.
 * Returns every protocol that matched (by header or by a subChiefComplaint),
 * with per-subChiefComplaint match flags so matches can be highlighted.
 */
export function searchEmsProtocols(
	query: string
): ChiefComplaintSearchResult[] {
	const trimmed = query.trim()

	// Empty query → show all protocols with all their subChiefComplaints.
	if (!trimmed) {
		return EMS_PROTOCOLS.filter((p) => p.protocol > 0).map((protocol) => ({
			protocol,
			protocolMatched: false,
			subChiefComplaints: (protocol.subChiefComplaints ?? [])
				.filter((scc) => scc.enabled !== false)
				.map((scc) => ({ subChiefComplaint: scc, matched: false })),
		}))
	}

	const isNumeric = /^\d+$/.test(trimmed)
	const lowerQuery = trimmed.toLowerCase()

	const results: ChiefComplaintSearchResult[] = []

	for (const protocol of EMS_PROTOCOLS) {
		if (protocol.protocol <= 0) continue

		let protocolMatched = false

		if (isNumeric) {
			// Numeric search → match the protocol number (prefix match so "1"
			// matches 1, 10, 12, etc.).
			protocolMatched = protocol.protocol.toString().startsWith(trimmed)
		} else {
			protocolMatched =
				protocol.name.toLowerCase().includes(lowerQuery) ||
				protocol.shortName.toLowerCase().includes(lowerQuery)
		}

		const enabledSccs = (protocol.subChiefComplaints ?? []).filter(
			(scc) => scc.enabled !== false
		)

		// On a text search, flag subChiefComplaints that match.
		const sccMatches = enabledSccs.map((scc) => {
			const matched =
				!isNumeric &&
				(scc.name.toLowerCase().includes(lowerQuery) ||
					scc.display.toLowerCase().includes(lowerQuery))
			return { subChiefComplaint: scc, matched }
		})

		const anySccMatched = sccMatches.some((s) => s.matched)

		// Include the protocol if its header matched, or any subChiefComplaint
		// matched the query.
		if (protocolMatched || anySccMatched) {
			// If the protocol header itself matched (numeric code or chief
			// complaint name), show ALL of its subChiefComplaints. If only a
			// subChiefComplaint matched, show only the matching ones.
			const visibleSccs = protocolMatched
				? sccMatches
				: sccMatches.filter((s) => s.matched)

			results.push({
				protocol,
				protocolMatched,
				subChiefComplaints: visibleSccs,
			})
		}
	}

	// Sort so protocols with a matching subChiefComplaint surface naturally,
	// keeping numeric order otherwise.
	results.sort((a, b) => a.protocol.protocol - b.protocol.protocol)

	return results
}
