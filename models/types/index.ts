import {
	ResponsePrioritiesLong,
	ResponsePrioritiesShort,
} from './ResponsePriorities'

type ResponsePriorities = ResponsePrioritiesLong | ResponsePrioritiesShort

import { ResourceType, SectionType } from './Resources'

export type {
	ResourceType,
	ResponsePriorities,
	ResponsePrioritiesLong,
	ResponsePrioritiesShort,
	SectionType,
}
