import type { EmsProtocol, SubChiefComplaint } from '@/models/interfaces'
import {
	getEmsProtocol,
	searchEmsProtocols,
	type ChiefComplaintSearchResult,
} from './ems'
import { getFireProtocol, searchFireProtocols } from './fire'
import { getPoliceProtocol, searchPoliceProtocols } from './police'

// ---------------------------------------------------------------------------
// Service-aware protocol facade
//
// The call workflow is shared across EMS / Fire / Police. Components should
// resolve and search protocols through this facade rather than importing a
// single service's registry directly. To add a new service, register its
// `get`/`search` functions in the maps below.
// ---------------------------------------------------------------------------

export type Service = 'ems' | 'fire' | 'police'

// `EmsProtocol` is the generic protocol shape shared by every service. Export
// a service-neutral alias so new code can avoid the EMS-specific name.
export type ServiceProtocol = EmsProtocol
export type { ChiefComplaintSearchResult, EmsProtocol, SubChiefComplaint }

const PROTOCOL_GETTERS: Record<
	Service,
	(protocolNumber: number) => EmsProtocol | undefined
> = {
	ems: getEmsProtocol,
	fire: getFireProtocol,
	police: getPoliceProtocol,
}

const PROTOCOL_SEARCHERS: Record<
	Service,
	(query: string) => ChiefComplaintSearchResult[]
> = {
	ems: searchEmsProtocols,
	fire: searchFireProtocols,
	police: searchPoliceProtocols,
}

/** Resolve a protocol by number for the given service. */
export function getProtocol(
	service: Service,
	protocolNumber: number
): EmsProtocol | undefined {
	return PROTOCOL_GETTERS[service]?.(protocolNumber)
}

/** Search a service's protocols by free-text/number query. */
export function searchProtocols(
	service: Service,
	query: string
): ChiefComplaintSearchResult[] {
	return PROTOCOL_SEARCHERS[service]?.(query) ?? []
}
