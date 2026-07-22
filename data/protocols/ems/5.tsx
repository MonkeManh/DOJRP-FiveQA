import { EmsProtocol } from '@/models/interfaces'
import { BeingSent } from '../instructions'
import {
	AnswerDisplay,
	B,
	Definition,
	DispatcherText,
	DispatchIndicator,
	Override,
	QuestionContext,
} from '../utils'

export const EMS_PROTOCOL_05: EmsProtocol = {
	protocol: 5,
	name: 'Back Pain (Non-Traumatic or Non-Recent Trauma)',
	shortName: 'Back Pain',
	defaultCode: '05A01',
	definitions: [],
	questions: [
		{
			text: (
				<p>
					<B>When</B> did this <B>start/happen</B>?
				</p>
			),
			enabled: true,
			questionId: 'onset',
			answers: [
				{
					answer: 'Less than 6 hours ago',
					display: 'Started/Happened now (< 6 hrs).',
					answerDisplayShort: (
						<AnswerDisplay>
							Started/Happened now (&lt; 6 hrs)
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay>
							The pain started/happened less than 6 hours ago.
						</AnswerDisplay>
					),
					displayPriority: 1,
					continue: true,
					enabled: true,
				},
				{
					answer: 'More than 6 hours ago',
					display: 'Started/Happened earlier (>= 6 hrs).',
					answerDisplayShort: (
						<AnswerDisplay>
							Started/Happened earlier (&gt;= 6 hrs)
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay>
							The pain started/happened more than 6 hours ago.
						</AnswerDisplay>
					),
					displayPriority: 1,
					continue: true,
					enabled: true,
				},
				{
					answer: 'Unknown',
					display: 'Unk when started/happened.',
					answerDisplayShort: (
						<AnswerDisplay>Unk when started/happened</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay>
							It&apos;s unknown when the pain started/happened.
						</AnswerDisplay>
					),
					displayPriority: 1,
					continue: true,
					enabled: true,
				},
			],
		},

		{
			text: (
				<p>
					What <B>caused</B> the <B>back pain</B>?
				</p>
			),
			enabled: true,
			questionId: 'cause',
			elevateDefinition: ['nonTraumatic', 'trauma'],
			defaultTab: 'adnl-info',
			answers: [
				{
					answer: 'NON-TRAUMATIC',
					display: 'Back pain caused by non-traumatic med cond.',
					answerDisplayShort: (
						<AnswerDisplay>
							Back pain caused by non-traumatic med cond.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay>
							The back pain is caused by a non-traumatic medical
							condition.
						</AnswerDisplay>
					),
					pushCodes: ['05A01'],
					displayPriority: 5,
					continue: true,
					enabled: true,
				},
				{
					answer: 'TRAUMA',
					display: 'Back pain caused by traumatic injury.',
					answerDisplayShort: (
						<AnswerDisplay>
							Back pain caused by traumatic injury.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay>
							The back pain is caused by a traumatic injury.
						</AnswerDisplay>
					),
					selectionInstructs: ({ answers }) => {
						const onsetAnswer = answers.find(
							(a) => a.questionId === 'onset'
						)?.answer
						if (onsetAnswer === 'Less than 6 hours ago') {
							return { pushCodes: ['05A02'] }
						} else {
							return { shuntTo: 30 }
						}
					},
					displayPriority: 5,
					continue: true,
					enabled: true,
				},
				{
					answer: 'Fall',
					display: 'Back pain caused by a fall.',
					answerDisplayShort: (
						<AnswerDisplay>
							Back pain caused by a fall.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay>
							The back pain is caused by a fall.
						</AnswerDisplay>
					),
					selectionInstructs: ({ answers }) => {
						const onsetAnswer = answers.find(
							(a) => a.questionId === 'onset'
						)?.answer
						if (onsetAnswer === 'Less than 6 hours ago') {
							return { pushCodes: ['05A02'] }
						} else {
							return { shuntTo: 17 }
						}
					},
					displayPriority: 5,
					continue: true,
					enabled: true,
				},
				{
					answer: 'Unknown',
					display: 'Unk cause of back pain.',
					answerDisplayShort: (
						<AnswerDisplay>Unk cause of back pain.</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay>
							The cause of the back pain is unknown.
						</AnswerDisplay>
					),
					pushCodes: ['05A01'],
					displayPriority: 5,
					continue: true,
					enabled: true,
				},
			],
		},

		{
			text: (
				<p>
					Does **pronoun** have <B>difficulty breathing</B>?
				</p>
			),
			firstPersonText: (
				<DispatcherText>
					<DispatchIndicator /> Is the caller having difficulty
					breathing?
				</DispatcherText>
			),
			enabled: true,
			questionId: 'difficultyBreathing',
			answers: [
				{
					answer: 'No',
					display: 'No diff breathing.',
					answerDisplayShort: (
						<AnswerDisplay>No diff breathing.</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay>
							**pronoun** is not having difficulty breathing.
						</AnswerDisplay>
					),
					displayPriority: 10,
					continue: true,
					enabled: true,
				},
				{
					answer: 'Yes',
					display: 'Diff breathing.',
					answerDisplayShort: (
						<AnswerDisplay type="prioritySx">
							Diff breathing.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay type="prioritySx">
							**pronoun** is having difficulty breathing.
						</AnswerDisplay>
					),
					pushCodes: ['05C04'],
					displayPriority: 10,
					continue: true,
					enabled: true,
				},
				{
					answer: 'Unknown',
					display: 'Unk diff breathing.',
					answerDisplayShort: (
						<AnswerDisplay>Unk diff breathing.</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay>
							It&apos;s unknown if **pronoun** is having
							difficulty breathing.
						</AnswerDisplay>
					),
					displayPriority: 10,
					continue: true,
					enabled: true,
				},
			],
		},

		{
			text: (
				<p>
					Does **pronoun** <B>also</B> have <B>chest pain</B> or{' '}
					<B>chest discomfort</B>?
				</p>
			),
			firstPersonText: (
				<p>
					Does **pronoun** <B>also</B> have <B>chest pain</B> or{' '}
					<B>chest discomfort</B>?
				</p>
			),
			enabled: true,
			questionId: 'chestPain',
			preRenderInstructs: ({ patient }) => {
				const { age, ageUnit, gender } = patient
				const ageAsNum = Number(age)
				if (
					age === 'unknown' ||
					(gender === 'female' &&
						ageAsNum >= 45 &&
						ageUnit === 'years') ||
					(gender !== 'female' &&
						ageAsNum >= 45 &&
						ageUnit === 'years')
				) {
					return { show: true }
				} else return { show: false }
			},
			preRenderLogic: (
				<p>
					The patient is a <B>female &gt;= 45</B> years old, a{' '}
					<B>male &gt;= 35</B> years (or gender unknown).
				</p>
			),
			preRenderDeps: ['patient.age', 'patient.ageUnit', 'patient.gender'],
			answers: [
				{
					answer: 'No',
					display: 'No chest pn/discomfort.',
					answerDisplayShort: (
						<AnswerDisplay>No chest pn/discomfort.</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay>
							**pronoun** does not have chest pain or chest
							discomfort.
						</AnswerDisplay>
					),
					displayPriority: 6,
					continue: true,
					enabled: true,
				},
				{
					answer: 'Yes',
					display: 'Chest pn/discomfort.',
					answerDisplayShort: (
						<AnswerDisplay type="prioritySx">
							Chest pn/discomfort.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay type="prioritySx">
							**pronoun** has chest pain or chest discomfort.
						</AnswerDisplay>
					),
					displayPriority: 4,
					shuntTo: 10,
					enabled: true,
				},
				{
					answer: 'Unknown',
					display: 'Unk chest pn/discomfort.',
					answerDisplayShort: (
						<AnswerDisplay>Unk chest pn/discomfort.</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay>
							It&apos;s unknown if **pronoun** has chest pain or
							chest discomfort.
						</AnswerDisplay>
					),
					displayPriority: 6,
					continue: true,
					enabled: true,
				},
			],
		},

		{
			text: (
				<p>
					Is **pronoun** <B>responding normally</B>{' '}
					<QuestionContext textSize="base">
						(completely alert)
					</QuestionContext>
					?
				</p>
			),
			firstPersonText: (
				<DispatcherText>
					<DispatchIndicator /> Is the caller responding normally
					(completely alert)?
				</DispatcherText>
			),
			enabled: true,
			questionId: 'respondingNormally',
			answers: [
				{
					answer: 'Yes',
					display: 'Responding nlly.',
					answerDisplayShort: (
						<AnswerDisplay>Responding nlly.</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay>
							**pronoun** is responding normally.
						</AnswerDisplay>
					),
					displayPriority: 8,
					continue: true,
					enabled: true,
				},
				{
					answer: 'No',
					display: 'Not responding nlly.',
					answerDisplayShort: (
						<AnswerDisplay type="prioritySx">
							Not responding nlly.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay type="prioritySx">
							**pronoun** is not responding normally.
						</AnswerDisplay>
					),
					pushCodes: ['05D01'],
					displayPriority: 8,
					continue: true,
					enabled: true,
				},
				{
					answer: 'Unknown',
					display: 'Unk if responding nlly.',
					answerDisplayShort: (
						<AnswerDisplay>Unk if responding nlly.</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay>
							It&apos;s unknown if **pronoun** is responding
							normally.
						</AnswerDisplay>
					),
					pushCodes: ['05D01'],
					displayPriority: 8,
					continue: true,
					enabled: true,
				},
			],
		},

		{
			text: (
				<p>
					Does **pronoun** appear <B>ashen</B> or <B>gray</B>?
				</p>
			),
			enabled: true,
			questionId: 'ashenGray',
			preRenderInstructs: ({ patient }) => {
				const { age, ageUnit, callerType } = patient

				const ageAsNum = Number(age)
				if (
					(typeof ageAsNum === 'number' &&
						ageAsNum < 50 &&
						ageUnit === 'years') ||
					ageUnit !== 'years'
				) {
					return { show: false }
				}

				if (callerType === 'first' || callerType === 'first-alone') {
					return { show: false }
				}

				return { show: true }
			},
			preRenderLogic: (
				<p>
					The patient is a <B>adult (&gt;= 50 years)</B> and the
					caller is not the patient alone.
				</p>
			),
			preRenderDeps: [
				'patient.age',
				'patient.ageUnit',
				'patient.callerType',
			],
			answers: [
				{
					answer: 'No',
					display: 'No ashen/gray color change.',
					answerDisplayShort: (
						<AnswerDisplay>
							No ashen/gray color change.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay>
							**pronoun** does not appear ashen or gray.
						</AnswerDisplay>
					),
					displayPriority: 9,
					continue: true,
					sendIfDelta: true,
					enabled: true,
				},
				{
					answer: 'Yes',
					display: 'Ashen/gray color change.',
					answerDisplayShort: (
						<AnswerDisplay type="prioritySx">
							Ashen/gray color change.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay type="prioritySx">
							**pronoun** appears ashen or gray.
						</AnswerDisplay>
					),
					pushCodes: ['05D02'],
					displayPriority: 9,
					continue: true,
					sendIfDelta: true,
					enabled: true,
				},
				{
					answer: 'Unknown',
					display: 'Unk if ashen/gray color change.',
					answerDisplayShort: (
						<AnswerDisplay>
							Unk if ashen/gray color change.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay>
							It&apos;s unknown if **pronoun** appears ashen or
							gray.
						</AnswerDisplay>
					),
					displayPriority: 9,
					continue: true,
					sendIfDelta: true,
					enabled: true,
				},
			],
		},

		{
			text: (
				<p>
					Has **pronoun** ever been <B>diagnosed</B> with an{' '}
					<B>aortic aneurysm</B>?
				</p>
			),
			firstPersonText: (
				<p>
					Have you ever been <B>diagnosed</B> with an{' '}
					<B>aortic aneurysm</B>?
				</p>
			),
			enabled: true,
			questionId: 'diagnosedAorticAneurysm',
			elevateDefinition: 'susp-aortic-aneurysm',
			defaultTab: 'adnl-info',
			answers: [
				{
					answer: 'No',
					display: 'No diagnosed aortic aneurysm/dissection.',
					answerDisplayShort: (
						<AnswerDisplay>
							No diagnosed aortic aneurysm/dissection.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay>
							**pronoun** has no diagnosed aortic aneurysm or
							dissection.
						</AnswerDisplay>
					),
					displayPriority: 2,
					continue: true,
					enabled: true,
				},
				{
					answer: 'Yes',
					display: 'Diagnosed aortic aneurysm/dissection.',
					answerDisplayShort: (
						<AnswerDisplay type="subChiefComplaint">
							Diagnosed aortic aneurysm/dissection.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay type="subChiefComplaint">
							**pronoun** has a diagnosed aortic aneurysm or
							dissection.
						</AnswerDisplay>
					),
					pushCodes: ['05C02'],
					displayPriority: 2,
					continue: true,
					enabled: true,
				},
				{
					answer: 'Unknown',
					display: 'Unk diagnosed aortic aneurysm/dissection.',
					answerDisplayShort: (
						<AnswerDisplay>
							Unk diagnosed aortic aneurysm/dissection.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay>
							It&apos;s unknown if **pronoun** has a diagnosed
							aortic aneurysm or dissection.
						</AnswerDisplay>
					),
					displayPriority: 2,
					continue: true,
					enabled: true,
				},
			],
		},

		{
			text: (
				<p>
					Ask **pronoun2** to <B>describe</B> the pain
				</p>
			),
			firstPersonText: (
				<p>
					Please <B>describe</B> the pain.
				</p>
			),
			enabled: true,
			questionId: 'describePain',
			preRenderInstructs: ({ patient, subChiefComplaint }) => {
				if (subChiefComplaint === 'Diagnosed aortic aneurysm') {
					return { show: false }
				}
				const { age, ageUnit } = patient
				const ageAsNum = Number(age)
				if (
					(typeof ageAsNum === 'number' &&
						ageAsNum < 50 &&
						ageUnit === 'years') ||
					(ageUnit !== 'years' && age !== 'unknown')
				) {
					return { show: false }
				}
				return { show: true }
			},
			preRenderLogic: (
				<p>
					The patient is <B>&gt;= 50 years old</B> (or unknown age)
					and the sub Chief Complaint is not{' '}
					<B>Diagnosed aortic aneurysm</B>.
				</p>
			),
			preRenderDeps: [
				'patient.age',
				'patient.ageUnit',
				'subChiefComplaint',
			],
			elevateDefinition: 'susp-aortic-aneurysm',
			defaultTab: 'adnl-info',
			answers: [
				{
					answer: 'Ripping/tearing pain',
					display: 'Ripping/tearing pn.',
					answerDisplayShort: (
						<AnswerDisplay type="prioritySx">
							Ripping/tearing pn.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay type="prioritySx">
							**pronoun** describes the pain as ripping or
							tearing.
						</AnswerDisplay>
					),
					pushCodes: ['05C01'],
					displayPriority: 3,
					continue: true,
					enabled: true,
				},
				{
					answer: 'Other (not ripping/tearing):',
					display: 'Pn described as: {input}',
					answerDisplayShort: (
						<AnswerDisplay>
							Pn described as:{' '}
							<span className="text-blue-700 dark:text-blue-500">
								**input**
							</span>
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay>
							**pronoun** describes the pain as:{' '}
							<span className="text-blue-700 dark:text-blue-500">
								**input**
							</span>
						</AnswerDisplay>
					),
					displayPriority: 3,
					continue: true,
					input: true,
					enabled: true,
				},
				{
					answer: 'Unable to describe',
					answerDisplayShort: (
						<AnswerDisplay>Unable to describe pain.</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay>
							**pronoun** is unable to describe the pain.
						</AnswerDisplay>
					),
					displayPriority: 3,
					continue: true,
					enabled: true,
				},
			],
		},

		{
			text: (
				<p>
					Did **pronoun** <B>faint</B>{' '}
					<QuestionContext textSize="base">
						(pass out)
					</QuestionContext>{' '}
					or <B>nearly</B> faint?
				</p>
			),
			firstPersonText: (
				<p>
					Did you <B>faint</B>{' '}
					<QuestionContext textSize="base">
						(pass out)
					</QuestionContext>{' '}
					or <B>nearly</B> faint?
				</p>
			),
			enabled: true,
			questionId: 'fainting',
			preRenderInstructs: ({ patient }) => {
				const { age, ageUnit } = patient
				const ageAsNum = Number(age)
				if (
					age === 'unknown' ||
					(ageAsNum >= 50 && ageUnit === 'years')
				) {
					return { show: true }
				} else {
					return { show: false }
				}
			},
			preRenderLogic: (
				<p>
					The patient is <B>50 years or older</B>.
				</p>
			),
			preRenderDeps: ['patient.age', 'patient.ageUnit'],
			answers: [
				{
					answer: 'No',
					display: 'Not fainted or nearly faint.',
					answerDisplayShort: (
						<AnswerDisplay>
							Not fainted or nearly faint.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay>
							**pronoun** has not fainted or nearly fainted.
						</AnswerDisplay>
					),
					displayPriority: 5,
					continue: true,
					enabled: true,
				},
				{
					answer: 'Yes',
					display: 'Fainted or nearly faint.',
					answerDisplayShort: (
						<AnswerDisplay type="prioritySx">
							Fainted or nearly faint.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay type="prioritySx">
							**pronoun** has fainted or nearly fainted.
						</AnswerDisplay>
					),
					pushCodes: ['05C03'],
					displayPriority: 5,
					continue: true,
					enabled: true,
				},
				{
					answer: 'Unknown',
					display: 'Unk if fainted or nearly faint.',
					answerDisplayShort: (
						<AnswerDisplay>
							Unk if fainted or nearly faint.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay>
							It&apos;s unknown if **pronoun** has fainted or
							nearly fainted.
						</AnswerDisplay>
					),
					displayPriority: 5,
					continue: true,
					enabled: true,
				},
			],
		},
	],
	detCodes: [
		{
			priority: 'A',
			codes: [
				{
					code: '05A01',
					text: (
						<p>
							<Definition>NON-TRAUMATIC</Definition> back pain
						</p>
					),
					responsePlan: 1,
					codePriority: 1,
					enabled: true,
				},
				{
					code: '05A02',
					text: (
						<p>
							<Definition>NON-RECENT</Definition>{' '}
							<QuestionContext textSize="sm">
								(&gt;= 6hrs)
							</QuestionContext>{' '}
							traumatic back pain{' '}
							<QuestionContext textSize="sm">
								(<B>without</B> priority symptoms)
							</QuestionContext>
						</p>
					),
					responsePlan: 1,
					codePriority: 2,
					enabled: true,
				},
			],
		},
		{
			priority: 'C',
			codes: [
				{
					code: '05C00',
					text: <Override />,
					responsePlan: 1,
					codePriority: 0,
					enabled: true,
				},
				{
					code: '05C01',
					text: (
						<p>
							<Definition>SUSPECTED</Definition> aortic{' '}
							<B>aneurysm</B>{' '}
							<QuestionContext textSize="sm">
								(tearing/ripping pain)
							</QuestionContext>{' '}
							&gt;= 50
						</p>
					),
					responsePlan: 1,
					codePriority: 1,
					enabled: true,
				},
				{
					code: '05C02',
					text: (
						<p>
							<B>Diagnosed</B> aortic aneurysm
						</p>
					),
					responsePlan: 1,
					codePriority: 2,
					enabled: true,
				},
				{
					code: '05C03',
					text: (
						<p>
							<B>Fainting</B> or <B>near fainting</B> &gt;= 50
						</p>
					),
					responsePlan: 1,
					codePriority: 3,
					enabled: true,
				},
				{
					code: '05C04',
					text: (
						<p>
							<B>Difficulty</B> breathing
						</p>
					),
					responsePlan: 1,
					codePriority: 4,
					enabled: true,
				},
			],
		},
		{
			priority: 'D',
			codes: [
				{
					code: '05D00',
					text: <Override />,
					responsePlan: 1,
					codePriority: 0,
					enabled: true,
				},
				{
					code: '05D01',
					text: (
						<p>
							<B>Not</B> alert
						</p>
					),
					responsePlan: 1,
					codePriority: 1,
					enabled: true,
				},
				{
					code: '05D02',
					text: (
						<p>
							<B>Ashen</B> or <B>gray</B> color reported &gt;= 50
						</p>
					),
					responsePlan: 1,
					codePriority: 2,
					enabled: true,
				},
			],
		},
	],
	pdis: [
		{
			text: <BeingSent service="EMS" />,
		},
	],
	critPdis: [],
	dlsLinks: [
		{
			text: <p className="font-bold">Unconscious</p>,
			goto: 'NABC-1',
		},
	],
}
