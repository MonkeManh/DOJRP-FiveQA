import React from 'react'
import { SectionType } from '../types'

export interface ResourceSectionConfig {
	label: string
	type: SectionType
}

export interface ResourceConfig {
	title: string
	icon: React.ComponentType<{ className?: string }>
	color: string
	sections: ResourceSectionConfig[]
}
