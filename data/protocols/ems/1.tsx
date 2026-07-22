import type { EmsProtocol } from '@/models/interfaces'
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

export const EMS_PROTOCOL_01: EmsProtocol = {
	protocol: 1,
	name: 'Abdominal Pain / Problems',
	shortName: 'Abdo Pain',
	defaultCode: '01A01',
	definitions: [],
	subChiefComplaints: [
		{
			name: 'Testicle or groin pain (male)',
			display: 'Rptd testicle or groin pn.',
			answerDisplayShort: (
				<AnswerDisplay type="subChiefComplaint">
					Rptd testicle or groin pn.
				</AnswerDisplay>
			),
			answerDisplayLong: (
				<AnswerDisplay type="subChiefComplaint">
					**pronoun** has testicle or groin pain.
				</AnswerDisplay>
			),
			pushCodes: ['01A02'],
			displayPriority: 4,
			selectionPriority: 2,
			enabled: true,
		},
		{
			name: 'Diagnosed aortic aneurysm',
			display: 'Diagnosed aortic aneurysm/dissection.',
			answerDisplayShort: (
				<AnswerDisplay type="subChiefComplaint">
					Diagnosed aortic aneurysm/dissection.
				</AnswerDisplay>
			),
			answerDisplayLong: (
				<AnswerDisplay type="subChiefComplaint">
					**pronoun** has a diagnosed aortic aneurysm or dissection.
				</AnswerDisplay>
			),
			pushCodes: ['01C02'],
			displayPriority: 3,
			selectionPriority: 1,
			enabled: true,
		},
	],
	questions: [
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
			questionId: 'alert',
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
					displayPriority: 9,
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
					pushCodes: ['01D01'],
					displayPriority: 9,
					continue: true,
					send: true,
					enabled: true,
				},
				{
					answer: 'Unknown',
					display: 'Unk responding nlly.',
					answerDisplayShort: (
						<AnswerDisplay>Unk responding nlly.</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay>
							It&apos;s unknown if **pronoun** is responding
							normally.
						</AnswerDisplay>
					),
					pushCodes: ['01D01'],
					displayPriority: 9,
					continue: true,
					send: true,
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
			questionId: 'ashenOrGray',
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
					The patient is <B>&gt;= 50 years old</B> (or unknown age)
					and the caller is <B>not the patient</B>.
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
					displayPriority: 4,
					continue: true,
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
					pushCodes: ['01D02'],
					displayPriority: 4,
					continue: true,
					send: true,
					enabled: true,
				},
				{
					answer: 'Unknown',
					display: 'Unk ashen/gray color change.',
					answerDisplayShort: (
						<AnswerDisplay>
							Unk ashen/gray color change.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay>
							It&apos;s unknown if **pronoun** appears ashen or
							gray.
						</AnswerDisplay>
					),
					displayPriority: 4,
					continue: true,
					enabled: true,
				},
			],
		},

		{
			text: (
				<p>
					Is **pronoun** <B>pregnant</B>?
				</p>
			),
			firstPersonText: (
				<p>
					Are you <B>pregnant</B>?
				</p>
			),
			enabled: true,
			questionId: 'pregnant',
			preRenderInstructs: ({ patient }) => {
				const { age, ageUnit, gender } = patient

				const ageAsNum = Number(age)
				if (
					(typeof ageAsNum === 'number' &&
						(ageAsNum < 12 || ageAsNum > 50) &&
						ageUnit === 'years') ||
					ageUnit !== 'years' ||
					gender === 'male'
				) {
					return { show: false }
				}
				return { show: true }
			},
			preRenderLogic: (
				<p>
					The patient is a <B>female</B> between the ages of{' '}
					<B>12 and 50</B> (or unknown age).
				</p>
			),
			preRenderDeps: ['patient.age', 'patient.ageUnit', 'patient.gender'],
			answers: [
				{
					answer: 'No',
					display: 'Not pregnant.',
					answerDisplayShort: (
						<AnswerDisplay>Not pregnant.</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay>
							**pronoun** is not pregnant.
						</AnswerDisplay>
					),
					displayPriority: 4,
					continue: true,
					enabled: true,
				},
				{
					answer: 'Yes',
					display: 'Pregnant.',
					answerDisplayShort: (
						<AnswerDisplay type="prioritySx">
							Pregnant.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay type="prioritySx">
							**pronoun** is pregnant.
						</AnswerDisplay>
					),
					displayPriority: 4,
					shuntTo: 24,
					enabled: true,
				},
				{
					answer: 'Unknown',
					display: 'Unk if pregnant.',
					answerDisplayShort: (
						<AnswerDisplay>Unk if pregnant.</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay>
							It&apos;s unknown if **pronoun** is pregnant.
						</AnswerDisplay>
					),
					displayPriority: 4,
					continue: true,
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
			preRenderInstructs: ({ subChiefComplaint }) => {
				return {
					show: subChiefComplaint !== 'Diagnosed aortic aneurysm',
				}
			},
			preRenderLogic: (
				<p>
					The subChiefComplaint <B>Diagnosed aortic aneurysm</B> has
					not already been selected.
				</p>
			),
			preRenderDeps: ['subChiefComplaint'],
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
					displayPriority: 3,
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
					pushCodes: ['01C02'],
					displayPriority: 3,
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
					displayPriority: 3,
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
					pushCodes: ['01C01'],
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
				const { age, ageUnit, gender } = patient
				const ageAsNum = Number(age)
				if (
					age === 'unknown' ||
					(ageAsNum >= 12 &&
						ageAsNum <= 50 &&
						ageUnit === 'years' &&
						gender === 'female') ||
					(ageAsNum >= 50 && ageUnit === 'years')
				) {
					return { show: true }
				} else {
					return { show: false }
				}
			},
			preRenderLogic: (
				<p>
					The patient is either a{' '}
					<B>female between 12-50 years old</B> or{' '}
					<B>50 years or older</B>.
				</p>
			),
			preRenderDeps: ['patient.age', 'patient.ageUnit', 'patient.gender'],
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
					selectionInstructs: ({ patient }) => {
						const { age, ageUnit, gender } = patient
						const ageAsNum = Number(age)
						if (
							ageAsNum >= 12 &&
							ageAsNum <= 50 &&
							ageUnit === 'years' &&
							gender === 'female'
						) {
							return { pushCodes: ['01C04'] }
						} else {
							return { pushCodes: ['01C03'] }
						}
					},
					selectionLogic: (
						<ul className="list-inside list-disc space-y-1">
							<li>
								Patient is a <B>female</B> between the ages of{' '}
								<B>12-50</B> years (or age unknown) →{' '}
								<span className="text-charlie font-bold">
									01-C-04
								</span>
							</li>
							<li>
								otherwise →{' '}
								<span className="text-charlie font-bold">
									01-C-03
								</span>
							</li>
						</ul>
					),
					selectionDeps: [
						'patient.age',
						'patient.ageUnit',
						'patient.gender',
					],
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

		{
			text: (
				<p>
					Is there any pain <B>above</B> the <B>belly button</B>{' '}
					<QuestionContext textSize="base">(navel)</QuestionContext>?
				</p>
			),
			enabled: true,
			questionId: 'painAboveNavel',
			preRenderInstructs: ({ patient }) => {
				const { age, ageUnit, gender } = patient
				const ageAsNum = Number(age)
				if (
					age === 'unknown' ||
					(gender === 'female' &&
						ageAsNum >= 45 &&
						ageUnit === 'years') ||
					(gender === 'male' && ageAsNum >= 35 && ageUnit === 'years')
				) {
					return { show: true }
				} else {
					return { show: false }
				}
			},
			preRenderLogic: (
				<p>
					The patient is either a <B>female &gt;= 45 years</B> or a{' '}
					<B>male &gt;= 35 years</B> or age is unknown.
				</p>
			),
			preRenderDeps: ['patient.age', 'patient.ageUnit', 'patient.gender'],
			answers: [
				{
					answer: 'No',
					display: 'No pn above belly button.',
					answerDisplayShort: (
						<AnswerDisplay>No pn above belly button.</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay>
							**pronoun** has no pain above the belly button.
						</AnswerDisplay>
					),
					displayPriority: 5,
					continue: true,
					enabled: true,
				},
				{
					answer: 'Yes',
					display: 'Pn above belly button.',
					answerDisplayShort: (
						<AnswerDisplay type="prioritySx">
							Pn above belly button.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay type="prioritySx">
							**pronoun** has pain above the belly button.
						</AnswerDisplay>
					),
					selectionInstructs: ({ patient }) => {
						const { gender } = patient
						if (gender === 'female') {
							return { pushCodes: ['01C06'] }
						} else {
							return { pushCodes: ['01C05'] }
						}
					},
					selectionLogic: (
						<ul className="list-inside list-disc space-y-1">
							<li>
								Patient is <B>female</B> →{' '}
								<span className="text-charlie font-bold">
									01-C-06
								</span>
							</li>
							<li>
								Patient is <B>male</B> →{' '}
								<span className="text-charlie font-bold">
									01-C-05
								</span>
							</li>
						</ul>
					),
					selectionDeps: ['patient.gender'],
					displayPriority: 5,
					continue: true,
					enabled: true,
				},
				{
					answer: 'Unknown',
					display: 'Unk if pn above belly button.',
					answerDisplayShort: (
						<AnswerDisplay>
							Unk if pn above belly button.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay>
							It&apos;s unknown if **pronoun** has pain above the
							belly button.
						</AnswerDisplay>
					),
					selectionInstructs: ({ patient }) => {
						const { gender } = patient
						if (gender === 'female') {
							return { pushCodes: ['01C06'] }
						} else {
							return { pushCodes: ['01C05'] }
						}
					},
					selectionLogic: (
						<ul className="list-inside list-disc space-y-1">
							<li>
								Patient is <B>female</B> →{' '}
								<span className="text-charlie font-bold">
									01-C-06
								</span>
							</li>
							<li>
								Patient is <B>male</B> →{' '}
								<span className="text-charlie font-bold">
									01-C-05
								</span>
							</li>
						</ul>
					),
					selectionDeps: ['patient.gender'],
					displayPriority: 5,
					continue: true,
					enabled: true,
				},
			],
		},

		{
			text: (
				<p>
					Does **pronoun** have any <B>testicle</B> or <B>groin</B>{' '}
					pain?
				</p>
			),
			firstPersonText: (
				<p>
					Do you have any <B>testicle</B> or <B>groin</B> pain?
				</p>
			),
			enabled: true,
			questionId: 'testicleGroinPain',
			preRenderInstructs: ({ subChiefComplaint, patient }) => {
				return {
					show:
						subChiefComplaint !== 'Testicle or groin pain (male)' &&
						patient.gender === 'male',
				}
			},
			preRenderLogic: (
				<p>
					The sub Chief Complaint is not{' '}
					<B>Testicle or groin pain (male)</B> and the patient is{' '}
					<B>male</B>.
				</p>
			),
			preRenderDeps: ['subChiefComplaint', 'patient.gender'],
			answers: [
				{
					answer: 'No',
					answerDisplayShort: (
						<AnswerDisplay>
							No testicle or groin pain.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay>
							**pronoun** has no testicle or groin pain.
						</AnswerDisplay>
					),
					displayPriority: 6,
					continue: true,
				},
				{
					answer: 'Yes',
					display: 'Rptd testicle or groin pn.',
					answerDisplayShort: (
						<AnswerDisplay type="subChiefComplaint">
							Rptd testicle or groin pn.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay type="subChiefComplaint">
							**pronoun** has testicle or groin pain.
						</AnswerDisplay>
					),
					pushCodes: ['01A02'],
					displayPriority: 6,
					continue: true,
				},
				{
					answer: 'Unknown',
					display: 'Unk testicle or groin pn.',
					answerDisplayShort: (
						<AnswerDisplay>Unk testicle or groin pn.</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay>
							It&apos;s unknown if **pronoun** has testicle or
							groin pain.
						</AnswerDisplay>
					),
					displayPriority: 6,
					continue: true,
				},
			],
		},
	],
	detCodes: [
		{
			priority: 'A',
			codes: [
				{
					code: '01A01',
					text: <p>Abdominal Pain</p>,
					responsePlan: 1,
					codePriority: 2,
					enabled: true,
				},
				{
					code: '01A02',
					text: (
						<p>
							Non-traumatic <B>testicle</B> or <B>groin</B> pain{' '}
							<span className="text-sm text-red-700">(male)</span>
						</p>
					),
					responsePlan: 1,
					codePriority: 1,
					enabled: true,
				},
			],
		},
		{
			priority: 'C',
			codes: [
				{
					code: '01C00',
					text: <Override />,
					responsePlan: 3,
					codePriority: 0,
					enabled: true,
				},
				{
					code: '01C01',
					text: (
						<p>
							<Definition>SUSPECTED</Definition> aortic{' '}
							<B>aneurysm</B>{' '}
							<span className="text-sm text-red-700">
								(tearing/ripping pain)
							</span>{' '}
							&gt;= 50
						</p>
					),
					responsePlan: 3,
					codePriority: 1,
					enabled: true,
				},
				{
					code: '01C02',
					text: (
						<p>
							<B>Diagnosed</B> aortic <B>aneurysm</B>
						</p>
					),
					responsePlan: 3,
					codePriority: 2,
					enabled: true,
				},
				{
					code: '01C03',
					text: (
						<p>
							<B>Fainting</B> or <B>near fainting</B> &gt;= 50
						</p>
					),
					responsePlan: 3,
					codePriority: 3,
					enabled: true,
				},
				{
					code: '01C04',
					text: (
						<p>
							<B>Females</B> with <B>fainting</B> or{' '}
							<B>near fainting</B> 12-50
						</p>
					),
					responsePlan: 3,
					codePriority: 3,
					enabled: true,
				},
				{
					code: '01C05',
					text: (
						<p>
							<B>Males</B> with <B>pain above navel</B> &gt;= 35
						</p>
					),
					responsePlan: 3,
					codePriority: 4,
					enabled: true,
				},
				{
					code: '01C06',
					text: (
						<p>
							<B>Females</B> with <B>pain above navel</B> &gt;= 45
						</p>
					),
					responsePlan: 3,
					codePriority: 4,
					enabled: true,
				},
			],
		},
		{
			priority: 'D',
			codes: [
				{
					code: '01D00',
					text: <Override />,
					responsePlan: 4,
					codePriority: 0,
					enabled: true,
				},
				{
					code: '01D01',
					text: (
						<p>
							<B>Not</B> alert
						</p>
					),
					responsePlan: 4,
					codePriority: 1,
					enabled: true,
				},
				{
					code: '01D02',
					text: (
						<p>
							<B>Ashen</B> or <B>gray</B> color reported &gt;= 50
						</p>
					),
					responsePlan: 4,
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
			text: <B>Unconscious</B>,
			goto: 'NABC-1',
		},
	],
}
