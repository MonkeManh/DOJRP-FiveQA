export interface ResponsePlan {
	id: number
	incidentType?: string
	name: string
	units: ResponsePlanUnit[]
}

export interface ResponsePlanUnit {
	name: string
	responseMode?: string
	priority: number[]
	quantity?: number
	notification?: boolean
}
