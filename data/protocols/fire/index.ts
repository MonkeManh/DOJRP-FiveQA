import type { ChiefComplaintSearchResult } from '@/data/protocols/ems'
import type { EmsProtocol } from '@/models/interfaces'

// ---------------------------------------------------------------------------
// Fire protocol registry (scaffold)
//
// Fire protocols share the same shape as EMS protocols (`EmsProtocol` is the
// generic protocol interface). No fire protocols have been authored yet — add
// them to FIRE_PROTOCOLS as they are written and the chief-complaint search +
// protocol viewer will light up automatically.
// ---------------------------------------------------------------------------

export const FIRE_PROTOCOLS: EmsProtocol[] = []

// Quick lookup by protocol number.
export const FIRE_PROTOCOL_MAP: Record<number, EmsProtocol> =
	FIRE_PROTOCOLS.reduce(
		(acc, protocol) => {
			acc[protocol.protocol] = protocol
			return acc
		},
		{} as Record<number, EmsProtocol>
	)

export function getFireProtocol(
	protocolNumber: number
): EmsProtocol | undefined {
	return FIRE_PROTOCOL_MAP[protocolNumber]
}

/**
 * Searches fire protocols by a free-text/number query. Mirrors the EMS search
 * contract so the shared chief-complaint UI works unchanged. Returns an empty
 * list until fire protocols are authored.
 */
export function searchFireProtocols(
	_query: string
): ChiefComplaintSearchResult[] {
	// TODO: implement once FIRE_PROTOCOLS has content (mirror searchEmsProtocols).
	return []
}
