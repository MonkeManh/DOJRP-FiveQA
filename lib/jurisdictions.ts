// Jurisdiction code -> display name + municipality type (City, Township,
// etc). Fill in real values as they're provided; codes left with an empty
// type/name fall back to the raw code.
export interface JurisdictionInfo {
	name: string
	type: string
}

export const JURISDICTIONS: Record<string, JurisdictionInfo> = {
	BC: { name: 'Blaine', type: 'County' },
	CC: { name: 'Catfish', type: 'Unincorporated' },
	CH: { name: 'Chumash', type: 'Township' },
	CMSW: { name: 'Chiliad Mtn State Wilderness', type: 'Unincorporated' },
	DA: { name: 'Davis', type: 'District' },
	DP: { name: 'Del Perro', type: 'District' },
	DV: { name: 'Dignity Village', type: 'Village' },
	FZ: { name: 'Fort Zancudo', type: 'Fort' },
	GA: { name: 'GA', type: '' },
	GS: { name: 'Grapeseed', type: 'Township' },
	HA: { name: 'Harmony', type: 'Township' },
	LC: { name: 'Los Santos', type: 'County' },
	LCLS: { name: 'LCLS', type: '' },
	LS: { name: 'Los Santos', type: 'City' },
	LSLC: { name: 'LSLC', type: '' },
	NP: { name: 'Grand Senora National Park', type: 'Unincorporated' },
	PB: { name: 'Paleto Bay', type: 'Township' },
	RH: { name: 'Rockford Hills', type: 'District' },
	RW: { name: 'Roxwood', type: 'County' },
	RWT: { name: 'Marina Bay', type: 'City' },
	SC: { name: 'Stab City', type: 'Unincorporated' },
	SS: { name: 'Sandy Shores', type: 'City' },
	SST: { name: 'Sandy Shores', type: 'City' },
}

export function getJurisdictionName(code: string): string {
	const trimmed = code.trim()
	return JURISDICTIONS[trimmed]?.name || trimmed
}

export function getJurisdictionType(code: string): string {
	const trimmed = code.trim()
	return JURISDICTIONS[trimmed]?.type ?? ''
}
