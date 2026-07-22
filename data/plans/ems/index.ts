import type { EmsProtocol, ResponsePlan } from '@/models/interfaces'
import { emsPlans } from './plans'

export { emsPlans }

// Quick lookup by response plan id.
export const EMS_PLAN_MAP: Record<number, ResponsePlan> = emsPlans.reduce(
	(acc, plan) => {
		acc[plan.id] = plan
		return acc
	},
	{} as Record<number, ResponsePlan>
)

export function getEmsPlan(id: number): ResponsePlan | undefined {
	return EMS_PLAN_MAP[id]
}

/**
 * Returns the display name of a response plan by id, e.g. 1 -> "Alpha".
 * Falls back to a generic label when the plan is not found.
 */
export function getEmsPlanName(id: number): string {
	return EMS_PLAN_MAP[id]?.name ?? `Plan ${id}`
}

/**
 * Searches EMS response plans by a free-text/number query. A numeric query
 * matches the plan id; a text query matches the plan name, incident type, or
 * any unit name. An empty query returns every plan.
 */
export function searchEmsPlans(query: string): ResponsePlan[] {
	const trimmed = query.trim()
	if (!trimmed) return [...emsPlans].sort((a, b) => a.id - b.id)

	const isNumeric = /^\d+$/.test(trimmed)
	const lower = trimmed.toLowerCase()

	return emsPlans
		.filter((plan) => {
			if (isNumeric) return plan.id.toString().startsWith(trimmed)
			return (
				plan.name.toLowerCase().includes(lower) ||
				(plan.incidentType?.toLowerCase().includes(lower) ?? false) ||
				plan.units.some((u) => u.name.toLowerCase().includes(lower))
			)
		})
		.sort((a, b) => a.id - b.id)
}

export function getResponsePlanByCode(
	protocol: EmsProtocol,
	codeString: string,
	suffix?: string
): number {
	// Find the code object in the protocol determinants
	const codeObj = protocol.detCodes
		.flatMap((det) => det.codes)
		.find((code) => code.code === codeString)

	if (!codeObj) return 1 // Default fallback

	// If we have a suffix and the code has suffixes, look for the suffix
	if (suffix && suffix !== 'DEFAULT_SUFFIX' && codeObj.suffixes) {
		const subCode = codeObj.suffixes.find((sub) => sub.suffix === suffix)
		if (subCode && subCode.responsePlan !== undefined) {
			return subCode.responsePlan
		}
	}

	// Return the default plan for the code
	return codeObj.responsePlan
}
