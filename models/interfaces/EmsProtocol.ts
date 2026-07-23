import { ReactNode } from 'react'
import type { ResponsePrioritiesShort } from '../types'
import { EmsCase } from './CallData'

export interface ProtocolDefinition {
	id: string
	term: ReactNode
	definition: ReactNode
}

export interface SubChiefComplaint {
	name: string
	display: string
	answerDisplayShort?: ReactNode
	answerDisplayLong?: ReactNode
	pushCodes?: string[]
	pushSuffixes?: string[]
	displayPriority?: number
	selectionPriority?: number
	send?: boolean
	setSceneStatus?: 'secure' | 'not secure'
	enabled?: boolean
}

export type PatientContext = NonNullable<EmsCase['caseEntry']['patient']>

export interface AnsweredQuestion {
	questionId: string
	answer: string
	answerDisplay?: string
	answerListDisplayLong?: string
	answerListDisplayShort?: string
	codesPushed?: string[]
	suffixesPushed?: string[]
}

export interface ProtocolContext {
	patient: PatientContext
	subChiefComplaint: string
	/** Answers selected for earlier questions in this case. */
	answers: AnsweredQuestion[]
	/** Suffixes currently selectable/applied on the call (e.g. ['I', 'M']). */
	selectableSuffixes: string[]
	/** Determinant codes currently selectable/applied on the call (e.g. ['01A01']). */
	selectableCodes: string[]
}

export interface PreRenderResult {
	/** Whether the question/answer should be shown given the context. */
	show: boolean
}

export interface SelectionResult {
	/** Determinant codes to push onto the call when this answer is selected. */
	pushCodes?: string[]
	/** Determinant suffixes to push onto the call when this answer is selected. */
	pushSuffixes?: string[]
}

export type PreRenderInstructs = (context: ProtocolContext) => PreRenderResult

export type SelectionInstructs = (context: ProtocolContext) => SelectionResult

export interface ProtocolAnswer {
	/** The literal answer label shown to the dispatcher. */
	answer: string
	/** Short summary text written to the call narrative. */
	display?: string
	/** Rich short-form display rendered in the call summary. */
	answerDisplayShort?: ReactNode
	/** Rich long-form display rendered in the expanded call summary. */
	answerDisplayLong?: ReactNode
	/** Static determinant codes pushed when this answer is selected. */
	pushCodes?: string[]
	/** Static determinant suffixes pushed when this answer is selected. */
	pushSuffixes?: string[]
	/** Dynamic, context-aware code selection. Overrides/augments pushCodes. */
	selectionInstructs?: SelectionInstructs
	/** Human-readable explanation of the selectionInstructs logic. */
	selectionLogic?: ReactNode
	/** Context dependencies that should re-run the selection logic. */
	selectionDeps?: string[]
	/** Decides whether the question renders for the current context. */
	preRenderInstructs?: PreRenderInstructs
	/** Human-readable explanation of the preRenderInstructs logic. */
	preRenderLogic?: ReactNode
	/** Context dependencies that should re-run the pre-render logic. */
	preRenderDeps?: string[]
	/** Sort weight for ordering answers in the call summary. */
	displayPriority?: number
	/** Whether selecting this answer advances to the next question. */
	continue?: boolean
	/** Whether selecting this answer flags the call ready to send. */
	send?: boolean
	/**
	 * Whether selecting this answer flags the call to send only if it changes
	 * the current determinant outcome (a "delta" send).
	 */
	sendIfDelta?: boolean
	sendIfCharlie?: boolean
	sendIfCodes?: string[]

	setSceneStatus?: 'secure' | 'not secure'

	end?: boolean
	endIfUnco?: boolean
	/** Whether this answer accepts free-text input (renders {input}). */
	input?: boolean
	/** Jump to a different protocol number when selected. */
	shuntTo?: number
	enabled?: boolean

	/** Tool launching */
	launchTool?: 'EIDS'

	/** UniqueID */
	uuid?: string
}

export interface ProtocolQuestion {
	/** Third-person prompt rendered to the dispatcher. */
	text: ReactNode
	/** First-person variant used when the caller is the patient. */
	firstPersonText?: ReactNode
	enabled?: boolean
	/** Stable identifier used to persist the dispatcher's answer. */
	questionId: string
	/** Decides whether the question renders for the current context. */
	preRenderInstructs?: PreRenderInstructs
	/** Human-readable explanation of the preRenderInstructs logic. */
	preRenderLogic?: ReactNode
	/** Context dependencies that should re-run the pre-render logic. */
	preRenderDeps?: string[]
	/** A definition slug to elevate/surface alongside this question. */
	elevateDefinition?: string[] | string
	/** The default tab to focus when this question is active. */
	defaultTab?: string
	answers: ProtocolAnswer[]
}

export interface ProtocolSuffix {
	/** The suffix letter(s) appended to the code, e.g. "I". */
	suffix: string
	/** Rich description of what the suffix represents. */
	text: ReactNode
	/** The id of the ResponsePlan associated with this suffix. */
	responsePlan: number
	/** Sort weight among the code's suffixes. */
	codePriority: number
	enabled?: boolean
}

export interface ProtocolCode {
	/** The determinant code, e.g. "01A01". */
	code: string
	/** Rich description of the code. */
	text: ReactNode
	/** The id of the ResponsePlan associated with this code. */
	responsePlan: number
	/** Sort weight within the priority grouping. */
	codePriority: number

	notBreathing?: boolean
	uncertainBreathing?: boolean
	unknownBreathing?: boolean
	agonalBreathing?: boolean
	unconscious?: boolean
	multipleVictims?: boolean

	/** Suffixes that may be appended to this code (e.g. "I", "M"). */
	suffixes?: ProtocolSuffix[]
	enabled?: boolean
}

export interface ProtocolCodeGroup {
	priority: ResponsePrioritiesShort
	codes: ProtocolCode[]
}

export interface ProtocolPdi {
	/** Third-person instruction rendered to the dispatcher. */
	text: ReactNode
	/** First-person variant used when the caller is the patient. */
	firstPersonText?: ReactNode
}

export interface ProtocolDlsLink {
	text: ReactNode
	goto: string
}

export interface EmsProtocol {
	protocol: number
	name: string
	shortName: string
	defaultCode: string
	preSend?: ('agonal' | 'arrest' | 'unconscious' | 'multiple-patients')[]
	definitions: ProtocolDefinition[]
	subChiefComplaints?: SubChiefComplaint[]
	questions: ProtocolQuestion[]
	detCodes: ProtocolCodeGroup[]
	pdis: ProtocolPdi[]
	critPdis: ProtocolPdi[]
	/** Links into the Dispatch Life Support flow. */
	dlsLinks: ProtocolDlsLink[]
}
