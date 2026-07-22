export interface CallData {
	runNumber: string
	status: 'active' | 'abandoned' | 'completed'
	caseEntry: unknown
	emsCase: unknown
	fireCase: unknown
	lawCase: unknown
}

export interface EmsCase {
	caseEntry: {
		callerStatement: string
		chiefComplaintCode: {
			protocol: number
			selectedTime: string
		}
		initialComplaintCodes?: {
			protocol: number
			selectedTime: string
		}[]
		subChiefComplaint?: string
		patient?: {
			count: number | 'unknown' | 'multiple-unknown'
			callerType:
				| 'yes'
				| 'no'
				| 'first'
				| 'first-alone'
				| 'fourth'
				| 'alarm-co'
				| 'unknown'
			age: number | 'unknown'
			ageUnit: 'years' | 'months' | 'days' | 'unknown'
			gender: 'male' | 'female' | 'unknown'
			consciousness: 'yes' | 'no' | 'unknown'
			breathing:
				'yes' | 'no' | 'uncertain' | 'unknown' | 'agonal/ineffective'
		}
		analytics: {
			pageOpenedTime: string
			firstKeyStrokeTime: string
			caseCreatedTime: string
		}
	}
	questions: {
		list: {
			number: number
			questionId: string
			text: string
			textNoPronoun: string
			selectedAnswer: string
			selectedAnswerDisplay?: string
			selectedAnswerListDisplayLong?: string
			selectedAnswerListDisplayShort?: string
			selectedAnswerPushCodes?: string[]
			selectedAnswerPushSuffixes?: string[]
			answerDisplayPriority?: string[]
			omit?: boolean
			timestamp: string
		}[]
		isComplete: boolean
		analytics: {
			kqStartTime: string
			kqSendTime: string
			kqEndTime: string
		}
	}
	codes?: {
		selectableCodes?: {
			code: string
			pushedAt: string
			isRemoved: boolean
		}[]
		selectableSuffixes?: {
			suffix: string
			pushedAt: string
			isRemoved: boolean
		}[]
		selectedCode?: string
		selectedSuffix?: string
		analytics: {
			codeSentAtTime?: string
			codeSelectedTime?: string
			suffixSentAtTime?: string
			suffixSelectedTime?: string
		}
	}
}
