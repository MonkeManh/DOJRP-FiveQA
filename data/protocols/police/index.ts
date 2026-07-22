import type { ChiefComplaintSearchResult } from '@/data/protocols/ems'
import type { EmsProtocol } from '@/models/interfaces'

// ---------------------------------------------------------------------------
// Police protocol registry (scaffold)
//
// Police protocols share the same shape as EMS protocols (`EmsProtocol` is the
// generic protocol interface). No police protocols have been authored yet —
// add them to POLICE_PROTOCOLS as they are written and the chief-complaint
// search + protocol viewer will light up automatically.
// ---------------------------------------------------------------------------

export const POLICE_PROTOCOLS: EmsProtocol[] = []

// Quick lookup by protocol number.
export const POLICE_PROTOCOL_MAP: Record<number, EmsProtocol> =
	POLICE_PROTOCOLS.reduce(
		(acc, protocol) => {
			acc[protocol.protocol] = protocol
			return acc
		},
		{} as Record<number, EmsProtocol>
	)

export function getPoliceProtocol(
	protocolNumber: number
): EmsProtocol | undefined {
	return POLICE_PROTOCOL_MAP[protocolNumber]
}

/**
 * Searches police protocols by a free-text/number query. Mirrors the EMS
 * search contract so the shared chief-complaint UI works unchanged. Returns an
 * empty list until police protocols are authored.
 */
export function searchPoliceProtocols(
	_query: string
): ChiefComplaintSearchResult[] {
	// TODO: implement once POLICE_PROTOCOLS has content (mirror searchEmsProtocols).
	return []
}
