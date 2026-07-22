import { EmsProtocol } from '@/models/interfaces'
import { BeingSent } from '../instructions'
import {
	AnswerDisplay,
	B,
	DangerText,
	Definition,
	DispatcherText,
	DispatchIndicator,
	Override,
	QuestionContext,
} from '../utils'

export const EMS_PROTOCOL_02: EmsProtocol = {
	protocol: 2,
	name: 'Allergies (Reactions) / Envenomations (Stings, Bites)',
	shortName: 'Allergies',
	defaultCode: '02B01',
	definitions: [],
	preSend: ['agonal', 'arrest'],
	subChiefComplaints: [
		{
			name: 'Allergic reaction',
			display: 'Allergic rxn.',
			answerDisplayShort: (
				<AnswerDisplay type="subChiefComplaint">
					Allergic rxn.
				</AnswerDisplay>
			),
			answerDisplayLong: (
				<AnswerDisplay type="subChiefComplaint">
					This is an allergic reaction situation.
				</AnswerDisplay>
			),
			displayPriority: 5,
			selectionPriority: 2,
			enabled: true,
		},
		{
			name: 'Allergic reaction concern only (asymptomatic)',
			display: 'Allergic rxn concern only.',
			answerDisplayShort: (
				<AnswerDisplay type="subChiefComplaint">
					Allergic rxn concern only.
				</AnswerDisplay>
			),
			answerDisplayLong: (
				<AnswerDisplay type="subChiefComplaint">
					This is an allergic reaction concern only situation.
				</AnswerDisplay>
			),
			displayPriority: 5,
			selectionPriority: 3,
			enabled: true,
		},
		{
			name: 'Snakebite',
			display: 'Snakebite.',
			answerDisplayShort: (
				<AnswerDisplay type="subChiefComplaint">
					Snakebite.
				</AnswerDisplay>
			),
			answerDisplayLong: (
				<AnswerDisplay type="subChiefComplaint">
					This is a snakebite situation.
				</AnswerDisplay>
			),
			pushCodes: ['02D04'],
			displayPriority: 5,
			selectionPriority: 1,
			enabled: true,
		},
		{
			name: 'Spider bite',
			display: 'Spider bite.',
			answerDisplayShort: (
				<AnswerDisplay type="subChiefComplaint">
					Spider bite.
				</AnswerDisplay>
			),
			answerDisplayLong: (
				<AnswerDisplay type="subChiefComplaint">
					This is a spider bite situation.
				</AnswerDisplay>
			),
			pushCodes: ['02A02'],
			displayPriority: 5,
			selectionPriority: 1,
			enabled: true,
		},
		{
			name: 'SWARMING attack',
			display: 'Swarming attack.',
			answerDisplayShort: (
				<AnswerDisplay type="subChiefComplaint">
					Swarming attack.
				</AnswerDisplay>
			),
			answerDisplayLong: (
				<AnswerDisplay type="subChiefComplaint">
					This is a swarming attack situation.
				</AnswerDisplay>
			),
			pushCodes: ['02D03'],
			displayPriority: 5,
			selectionPriority: 1,
			enabled: true,
		},
		{
			name: 'Scorpion',
			display: 'Scorpion sting.',
			answerDisplayShort: (
				<AnswerDisplay type="subChiefComplaint">
					Scorpion sting.
				</AnswerDisplay>
			),
			answerDisplayLong: (
				<AnswerDisplay type="subChiefComplaint">
					This is a scorpion sting situation.
				</AnswerDisplay>
			),
			displayPriority: 5,
			selectionPriority: 1,
			enabled: true,
		},
		{
			name: 'Jellyfish',
			display: 'Jellyfish sting.',
			answerDisplayShort: (
				<AnswerDisplay type="subChiefComplaint">
					Jellyfish sting.
				</AnswerDisplay>
			),
			answerDisplayLong: (
				<AnswerDisplay type="subChiefComplaint">
					This is a jellyfish sting situation.
				</AnswerDisplay>
			),
			displayPriority: 5,
			selectionPriority: 1,
			enabled: true,
		},
		{
			name: 'Marine (fish)',
			display: 'Marine (fish).',
			answerDisplayShort: (
				<AnswerDisplay type="subChiefComplaint">
					Marine (fish).
				</AnswerDisplay>
			),
			answerDisplayLong: (
				<AnswerDisplay type="subChiefComplaint">
					This is a marine (fish) sting situation.
				</AnswerDisplay>
			),
			displayPriority: 5,
			selectionPriority: 1,
			enabled: true,
		},
		{
			name: 'Stingray/Lionfish',
			display: 'Stingray/Lionfish.',
			answerDisplayShort: (
				<AnswerDisplay type="subChiefComplaint">
					Stingray/Lionfish.
				</AnswerDisplay>
			),
			answerDisplayLong: (
				<AnswerDisplay type="subChiefComplaint">
					This is a stingray/Lionfish sting situation.
				</AnswerDisplay>
			),
			displayPriority: 5,
			selectionPriority: 1,
			enabled: true,
		},
		{
			name: 'Flying insect',
			display: 'Flying insect sting or bite.',
			answerDisplayShort: (
				<AnswerDisplay type="subChiefComplaint">
					Flying insect sting or bite.
				</AnswerDisplay>
			),
			answerDisplayLong: (
				<AnswerDisplay type="subChiefComplaint">
					This is a flying insect sting or bite situation.
				</AnswerDisplay>
			),
			displayPriority: 5,
			selectionPriority: 1,
			enabled: true,
		},
	],
	questions: [
		{
			text: (
				<DispatcherText>
					<DispatchIndicator /> Type of situation?
				</DispatcherText>
			),
			enabled: true,
			questionId: 'typeOfSituation',
			preRenderInstructs: ({ subChiefComplaint }) => {
				return { show: !subChiefComplaint }
			},
			preRenderLogic: (
				<p>
					A <B>sub chief complaint</B> has <B>not</B> been selected.
				</p>
			),
			preRenderDeps: ['subChiefComplaint'],
			answers: [
				{
					answer: 'Allergic reaction',
					display: 'Allergic reaction.',
					answerDisplayShort: (
						<AnswerDisplay type="subChiefComplaint">
							Allergic rxn.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay type="subChiefComplaint">
							This is an allergic reaction situation.
						</AnswerDisplay>
					),
					displayPriority: 5,
					continue: true,
					enabled: true,
				},
				{
					answer: 'Allergic reaction concern only (asymptomatic)',
					display: 'Allergic reaction concern only.',
					answerDisplayShort: (
						<AnswerDisplay type="subChiefComplaint">
							Allergic rxn concern only.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay type="subChiefComplaint">
							This is an allergic reaction concern only situation.
						</AnswerDisplay>
					),
					displayPriority: 5,
					continue: true,
					enabled: true,
				},
				{
					answer: 'Snakebite',
					display: 'Snakebite.',
					answerDisplayShort: (
						<AnswerDisplay type="subChiefComplaint">
							Snakebite.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay type="subChiefComplaint">
							This is a snakebite situation.
						</AnswerDisplay>
					),
					pushCodes: ['02D04'],
					displayPriority: 5,
					continue: true,
					enabled: true,
				},
				{
					answer: 'Spider bite',
					display: 'Spider bite.',
					answerDisplayShort: (
						<AnswerDisplay type="subChiefComplaint">
							Spider bite.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay type="subChiefComplaint">
							This is a spider bite situation.
						</AnswerDisplay>
					),
					pushCodes: ['02A02'],
					displayPriority: 5,
					continue: true,
					enabled: true,
				},
				{
					answer: 'SWARMING attack',
					display: 'Swarming attack.',
					answerDisplayShort: (
						<AnswerDisplay type="subChiefComplaint">
							Swarming attack.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay type="subChiefComplaint">
							This is a swarming attack situation.
						</AnswerDisplay>
					),
					pushCodes: ['02D03'],
					displayPriority: 5,
					continue: true,
					enabled: true,
				},
				{
					answer: 'Scorpion',
					display: 'Scorpion sting.',
					answerDisplayShort: (
						<AnswerDisplay type="subChiefComplaint">
							Scorpion sting.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay type="subChiefComplaint">
							This is a scorpion sting situation.
						</AnswerDisplay>
					),
					displayPriority: 5,
					continue: true,
					enabled: true,
				},
				{
					answer: 'Jellyfish',
					display: 'Jellyfish sting.',
					answerDisplayShort: (
						<AnswerDisplay type="subChiefComplaint">
							Jellyfish sting.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay type="subChiefComplaint">
							This is a jellyfish sting situation.
						</AnswerDisplay>
					),
					displayPriority: 5,
					continue: true,
					enabled: true,
				},
				{
					answer: 'Marine (fish)',
					display: 'Marine (fish).',
					answerDisplayShort: (
						<AnswerDisplay type="subChiefComplaint">
							Marine (fish).
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay type="subChiefComplaint">
							This is a marine (fish) sting situation.
						</AnswerDisplay>
					),
					displayPriority: 5,
					continue: true,
					enabled: true,
				},
				{
					answer: 'Stingray/Lionfish',
					display: 'Stingray/Lionfish.',
					answerDisplayShort: (
						<AnswerDisplay type="subChiefComplaint">
							Stingray/Lionfish.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay type="subChiefComplaint">
							This is a stingray/Lionfish sting situation.
						</AnswerDisplay>
					),
					displayPriority: 5,
					continue: true,
					enabled: true,
				},
				{
					answer: 'Flying insect',
					display: 'Flying insect sting or bite.',
					answerDisplayShort: (
						<AnswerDisplay type="subChiefComplaint">
							Flying insect sting or bite.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay type="subChiefComplaint">
							This is a flying insect sting or bite situation.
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
				<DangerText>
					<B>Where</B> is the <B>snake</B> now?
				</DangerText>
			),
			enabled: true,
			questionId: 'snakeLocation',
			preRenderInstructs: ({ subChiefComplaint }) => {
				return { show: subChiefComplaint === 'Snakebite' }
			},
			preRenderLogic: (
				<p>
					The <B>current situation</B> is a <B>snakebite</B>.
				</p>
			),
			preRenderDeps: ['subChiefComplaint'],
			answers: [
				{
					answer: 'Location:',
					display: 'Loc of snake: {input}',
					answerDisplayShort: (
						<AnswerDisplay type="safety">
							Loc of snake:{' '}
							<DispatcherText span>**input**</DispatcherText>
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay type="safety">
							The location of the snake is{' '}
							<DispatcherText span>**input**</DispatcherText>
						</AnswerDisplay>
					),
					displayPriority: 4,
					continue: true,
					input: true,
					enabled: true,
				},
				{
					answer: 'Gone',
					display: 'Snake is gone.',
					answerDisplayShort: (
						<AnswerDisplay type="safety">
							Snake is gone.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay type="safety">
							The snake is gone.
						</AnswerDisplay>
					),
					displayPriority: 4,
					continue: true,
					enabled: true,
				},
				{
					answer: 'Unknown',
					display: 'Unk where snake is.',
					answerDisplayShort: (
						<AnswerDisplay type="safety">
							Unk where snake is.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay type="safety">
							The location of the snake is unknown.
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
					pushCodes: ['02D01'],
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
					pushCodes: ['02B01'],
					displayPriority: 8,
					continue: true,
					enabled: true,
				},
			],
		},

		{
			text: (
				<p>
					Does **pronoun** have <B>difficulty breathing</B> or{' '}
					<B>swallowing</B>?
				</p>
			),
			firstPersonText: (
				<p>
					Do you have <B>difficulty breathing</B> or <B>swallowing</B>
					?
				</p>
			),
			enabled: true,
			questionId: 'diffBrthOrSwallow',
			elevateDefinition: 'ineffectiveBrth',
			defaultTab: 'adnl-info',
			answers: [
				{
					answer: 'No',
					display: 'No diff breathing or swallowing.',
					answerDisplayShort: (
						<AnswerDisplay>
							No diff breathing/swallowing.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay>
							**pronoun** has no difficulty breathing or
							swallowing.
						</AnswerDisplay>
					),
					pushCodes: ['02A01'],
					displayPriority: 9,
					continue: true,
					enabled: true,
				},
				{
					answer: 'Yes',
					display: 'Diff breathing or swallowing.',
					answerDisplayShort: (
						<AnswerDisplay type="prioritySx">
							Diff breathing/swallowing.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay type="prioritySx">
							**pronoun** has difficulty breathing or swallowing.
						</AnswerDisplay>
					),
					pushCodes: ['02C01'],
					displayPriority: 9,
					continue: true,
					enabled: true,
				},
				{
					answer: 'INEFFECTIVE BREATHING',
					display: 'Ineffective breathing.',
					answerDisplayShort: (
						<AnswerDisplay type="prioritySx">
							Ineffective breathing.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay type="prioritySx">
							**pronoun** has ineffective breathing.
						</AnswerDisplay>
					),
					pushCodes: ['02E01'],
					displayPriority: 9,
					continue: true,
					enabled: true,
					send: true,
				},
				{
					answer: 'Unknown',
					display: 'Unk if diff breathing/swallowing.',
					answerDisplayShort: (
						<AnswerDisplay>
							Unk if diff breathing/swallowing.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay>
							It&apos;s unknown if **pronoun** has difficulty
							breathing or swallowing.
						</AnswerDisplay>
					),
					pushCodes: ['02B01'],
					displayPriority: 9,
					continue: true,
					enabled: true,
				},
			],
		},

		{
			text: (
				<p>
					Does **pronoun** have <B>difficulty</B> speaking/crying{' '}
					<B>between</B> breaths?
				</p>
			),
			firstPersonText: (
				<DispatcherText>
					<DispatchIndicator /> Does the caller have difficulty
					speaking/crying between breaths?
				</DispatcherText>
			),
			enabled: true,
			questionId: 'diffSpeakBetweenBrths',
			preRenderInstructs: ({ answers }) => {
				const alertStatus = answers.find(
					(a) => a.questionId === 'respondingNormally'
				)?.answer
				const diffBreathingStatus = answers.find(
					(a) => a.questionId === 'diffBrthOrSwallow'
				)?.answer
				if (!alertStatus || !diffBreathingStatus) return { show: false }
				return {
					show: alertStatus !== 'Yes' && diffBreathingStatus !== 'No',
				}
			},
			preRenderLogic: (
				<p>
					The patient is other than alert <B>and</B> has difficulty
					breathing or swallowing.
				</p>
			),
			preRenderDeps: ['answers'],
			elevateDefinition: 'diffSpeakBetweenBrths',
			defaultTab: 'adnl-info',
			answers: [
				{
					answer: 'No',
					answerDisplayShort: (
						<AnswerDisplay>
							No diff speaking between breaths.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay>
							**pronoun** has no difficulty speaking between
							breaths.
						</AnswerDisplay>
					),
					displayPriority: 10,
					continue: true,
					sendIfDelta: true,
					enabled: true,
				},
				{
					answer: 'Yes',
					display: 'Diff speaking/crying btwn breaths.',
					answerDisplayShort: (
						<AnswerDisplay type="prioritySx">
							Diff speaking btwn breaths.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay type="prioritySx">
							**pronoun** has difficulty speaking between breaths.
						</AnswerDisplay>
					),
					pushCodes: ['02D02'],
					displayPriority: 10,
					continue: true,
					send: true,
					enabled: true,
				},
				{
					answer: 'Non-verbal (usual condition)',
					answerDisplayShort: (
						<AnswerDisplay>
							Non-verbal (usual condition).
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay>
							**pronoun** is non-verbal as a usual condition.
						</AnswerDisplay>
					),
					displayPriority: 10,
					continue: true,
					enabled: true,
				},
				{
					answer: 'Unknown',
					display: 'Unk if diff speaking between breaths.',
					answerDisplayShort: (
						<AnswerDisplay>
							Unk if diff speaking between breaths.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay>
							It&apos;s unknown if **pronoun** has difficulty
							speaking between breaths.
						</AnswerDisplay>
					),
					pushCodes: ['02B01'],
					displayPriority: 10,
					continue: true,
					sendIfDelta: true,
					enabled: true,
				},
			],
		},

		{
			text: (
				<p>
					Does **pronoun** appear to be <B>struggling to breathe</B>?
				</p>
			),
			enabled: true,
			questionId: 'strugglingToBreathe',
			preRenderInstructs: ({ answers }) => {
				const diffSpeaking = answers.find(
					(a) => a.questionId === 'diffSpeakBetweenBrths'
				)?.answer
				return { show: diffSpeaking === 'Yes' }
			},
			preRenderLogic: (
				<p>Patient has difficulty speaking between breaths.</p>
			),
			preRenderDeps: ['answers'],
			answers: [
				{
					answer: 'No',
					answerDisplayShort: (
						<AnswerDisplay>
							Not struggling to breathe.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay>
							**pronoun** does not appear to be struggling to
							breathe.
						</AnswerDisplay>
					),
					displayPriority: 10,
					continue: true,
					sendIfDelta: true,
					enabled: true,
				},
				{
					answer: 'Yes',
					display: 'Appears to be struggling to breathe.',
					answerDisplayShort: (
						<AnswerDisplay type="prioritySx">
							Struggling to breathe.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay type="prioritySx">
							**pronoun** appears to be struggling to breathe.
						</AnswerDisplay>
					),
					pushCodes: ['02D02'],
					displayPriority: 10,
					continue: true,
					send: true,
					enabled: true,
				},
				{
					answer: 'Unknown',
					display: 'Unk if struggling to breathe.',
					answerDisplayShort: (
						<AnswerDisplay>
							Unk if struggling to breathe.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay>
							It&apos;s unknown if **pronoun** appears to be
							struggling to breathe.
						</AnswerDisplay>
					),
					pushCodes: ['02B01'],
					displayPriority: 10,
					continue: true,
					sendIfDelta: true,
					enabled: true,
				},
			],
		},

		{
			text: (
				<p>
					Has **pronoun** ever had a <B>severe allergic reaction</B>{' '}
					to the <B>same</B> or <B>similar thing</B> before?
				</p>
			),
			firstPersonText: (
				<p>
					Have you ever had a <B>severe allergic reaction</B> to the{' '}
					<B>same</B> or <B>similar thing</B> before?
				</p>
			),
			enabled: true,
			questionId: 'severeRxnHx',
			answers: [
				{
					answer: 'No',
					display: 'No allergic rxn hx.',
					answerDisplayShort: (
						<AnswerDisplay>No allergic rxn hx.</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay>
							**pronoun** has no history of severe allergic
							reactions to the same or similar thing.
						</AnswerDisplay>
					),
					selectionInstructs: ({ subChiefComplaint }) => {
						if (
							subChiefComplaint ===
							'Allergic reaction concern only (asymptomatic)'
						) {
							return { pushCodes: ['02A03'] }
						} else return {}
					},
					selectionLogic: (
						<ul className="list-inside list-disc space-y-1">
							<li>
								The{' '}
								<b className="font-bold">current situation</b>{' '}
								is{' '}
								<b className="font-bold">
									Allergic reaction concern only
									(asymptomatic)
								</b>{' '}
								→{' '}
								<span className="text-alpha font-bold">
									02-A-03
								</span>
							</li>
						</ul>
					),
					selectionDeps: ['subChiefComplaint'],
					displayPriority: 3,
					continue: true,
					enabled: true,
				},
				{
					answer: 'Yes - not severe',
					display: 'Allergic rxn hx, not severe.',
					answerDisplayShort: (
						<AnswerDisplay>
							Allergic rxn hx, not severe.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay>
							**pronoun** has a history of allergic reactions to
							the same or similar thing, but they were not severe.
						</AnswerDisplay>
					),
					displayPriority: 3,
					continue: true,
					enabled: true,
				},
				{
					answer: 'Yes - severe',
					display: 'Severe allergic rxn hx.',
					answerDisplayShort: (
						<AnswerDisplay type="prioritySx">
							Severe allergic rxn hx.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay type="prioritySx">
							**pronoun** has a history of severe allergic
							reactions to the same or similar thing.
						</AnswerDisplay>
					),
					pushCodes: ['02C02'],
					displayPriority: 3,
					continue: true,
					enabled: true,
				},
				{
					answer: 'Unknown',
					display: 'Unk allergic rxn hx.',
					answerDisplayShort: (
						<AnswerDisplay>Unk allergic rxn hx.</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay>
							It&apos;s unknown if **pronoun** has a history of
							severe allergic reactions to the same or similar
							thing.
						</AnswerDisplay>
					),
					pushCodes: ['02B01'],
					displayPriority: 3,
					continue: true,
					enabled: true,
				},
			],
		},

		{
			text: (
				<p>
					Does **pronoun** have any <B>special injections</B> or{' '}
					<B>other medications</B> to treat this type of reaction?
				</p>
			),
			firstPersonText: (
				<p>
					Do you have any <B>special injections</B> or{' '}
					<B>other medications</B> to treat this type of reaction?
				</p>
			),
			enabled: true,
			questionId: 'specialMeds',
			defaultTab: 'prob-sufx',
			answers: [
				{
					answer: 'No',
					display: 'No injectable/medication for this rxn.',
					answerDisplayShort: (
						<AnswerDisplay>
							No injectable/medication for this rx.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay>
							**pronoun** has no special injections or other
							medications to treat this type of reaction.
						</AnswerDisplay>
					),
					displayPriority: 4,
					continue: true,
					enabled: true,
				},
				{
					answer: 'Yes - injection',
					display: 'Has injectable or EpiPen to treat allergic rxn.',
					answerDisplayShort: (
						<AnswerDisplay>
							Has injectable/EpiPen for allergic rx.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay>
							**pronoun** has a special injection or EpiPen to
							treat this type of reaction.
						</AnswerDisplay>
					),
					pushSuffixes: ['I'],
					displayPriority: 4,
					continue: true,
					enabled: true,
				},
				{
					answer: 'Yes - medication',
					display: 'Has other medication to treat allergic rxn.',
					answerDisplayShort: (
						<AnswerDisplay>
							Has other medication for allergic rx.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay>
							**pronoun** has other medications to treat this type
							of reaction.
						</AnswerDisplay>
					),
					pushSuffixes: ['M'],
					displayPriority: 4,
					continue: true,
					enabled: true,
				},
				{
					answer: 'Yes - both',
					display:
						'Has both injectable and other medication to treat allergic rxn.',
					answerDisplayShort: (
						<AnswerDisplay>
							Has injectable and other medication for allergic rx.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay>
							**pronoun** has both special injections and other
							medications to treat this type of reaction.
						</AnswerDisplay>
					),
					pushSuffixes: ['I', 'M'],
					displayPriority: 4,
					continue: true,
					enabled: true,
				},
				{
					answer: 'Unknown',
					display: 'Unk if has injectable/medication for this rxn.',
					answerDisplayShort: (
						<AnswerDisplay>
							Unk if has injectable/medication for this rx.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay>
							It&apos;s unknown if **pronoun** has any special
							injections or other medications to treat this type
							of reaction.
						</AnswerDisplay>
					),
					pushCodes: ['02B01'],
					displayPriority: 4,
					continue: true,
					enabled: true,
				},
			],
		},

		{
			text: (
				<p>
					Have they been <B>used</B>?
				</p>
			),
			enabled: true,
			questionId: 'usedSpecialMeds',
			preRenderInstructs: ({ selectableSuffixes }) => {
				return {
					show:
						selectableSuffixes.includes('I') ||
						selectableSuffixes.includes('M'),
				}
			},
			preRenderLogic: (
				<p>
					The caller has <B>special injections</B> or{' '}
					<B>medications</B> to treat this type of reaction.
				</p>
			),
			preRenderDeps: ['selectableSuffixes'],
			answers: [
				{
					answer: 'No',
					answerDisplayShort: (
						<AnswerDisplay>No use of special meds.</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay>
							The specific injections or other medicines have not
							been used.
						</AnswerDisplay>
					),
					displayPriority: 4,
					continue: true,
					enabled: true,
				},
				{
					answer: 'Yes',
					display: 'Spec injection or med used.',
					answerDisplayShort: (
						<AnswerDisplay>
							Spec injection or med used.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay>
							The specific injections or other medicines have been
							used.
						</AnswerDisplay>
					),
					displayPriority: 4,
					continue: true,
					enabled: true,
				},
				{
					answer: 'Unknown',
					display: 'Unk if spec injection or med used.',
					answerDisplayShort: (
						<AnswerDisplay>
							Unk if spec injection or med used.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay>
							It&apos;s unknown if the specific injections or
							other medicines have been used.
						</AnswerDisplay>
					),
					displayPriority: 4,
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
					code: '02A01',
					text: (
						<p>
							<B>No</B> difficulty breathing or swallowing{' '}
							<QuestionContext>
								(rash, hives, or itching may be present)
							</QuestionContext>
						</p>
					),
					responsePlan: 1,
					codePriority: 3,
					suffixes: [
						{
							suffix: 'I',
							text: <p>Injection administered or advised</p>,
							responsePlan: 1,
							codePriority: 1,
							enabled: true,
						},
						{
							suffix: 'M',
							text: <p>Medication administered or advised</p>,
							responsePlan: 1,
							codePriority: 1,
							enabled: true,
						},
					],
					enabled: true,
				},
				{
					code: '02A02',
					text: (
						<p>
							<B>Spider</B> bite
						</p>
					),
					responsePlan: 1,
					codePriority: 1,
					suffixes: [
						{
							suffix: 'I',
							text: <p>Injection administered or advised</p>,
							responsePlan: 1,
							codePriority: 1,
							enabled: true,
						},
						{
							suffix: 'M',
							text: <p>Medication administered or advised</p>,
							responsePlan: 1,
							codePriority: 1,
							enabled: true,
						},
					],
					enabled: true,
				},
				{
					code: '02A03',
					text: (
						<p>
							<B>Asymptomatic</B> allergic reaction complaint{' '}
							<QuestionContext>
								(<B>no</B> severe allergic reaction history)
							</QuestionContext>
						</p>
					),
					responsePlan: 1,
					codePriority: 2,
					suffixes: [
						{
							suffix: 'I',
							text: <p>Injection administered or advised</p>,
							responsePlan: 1,
							codePriority: 1,
							enabled: true,
						},
						{
							suffix: 'M',
							text: <p>Medication administered or advised</p>,
							responsePlan: 1,
							codePriority: 1,
							enabled: true,
						},
					],
					enabled: true,
				},
			],
		},
		{
			priority: 'B',
			codes: [
				{
					code: '02B00',
					text: <Override />,
					responsePlan: 2,
					codePriority: 0,
					suffixes: [
						{
							suffix: 'I',
							text: <p>Injection administered or advised</p>,
							responsePlan: 2,
							codePriority: 1,
							enabled: true,
						},
						{
							suffix: 'M',
							text: <p>Medication administered or advised</p>,
							responsePlan: 2,
							codePriority: 1,
							enabled: true,
						},
					],
					enabled: true,
				},
				{
					code: '02B01',
					text: (
						<p>
							<B>Unknown</B> status/<B>Other</B> codes <B>not</B>{' '}
							applicable
						</p>
					),
					responsePlan: 2,
					codePriority: 1,
					suffixes: [
						{
							suffix: 'I',
							text: <p>Injection administered or advised</p>,
							responsePlan: 2,
							codePriority: 1,
							enabled: true,
						},
						{
							suffix: 'M',
							text: <p>Medication administered or advised</p>,
							responsePlan: 2,
							codePriority: 1,
							enabled: true,
						},
					],
					enabled: true,
				},
			],
		},
		{
			priority: 'C',
			codes: [
				{
					code: '02C00',
					text: <Override />,
					responsePlan: 3,
					codePriority: 0,
					suffixes: [
						{
							suffix: 'I',
							text: <p>Injection administered or advised</p>,
							responsePlan: 3,
							codePriority: 1,
							enabled: true,
						},
						{
							suffix: 'M',
							text: <p>Medication administered or advised</p>,
							responsePlan: 3,
							codePriority: 1,
							enabled: true,
						},
					],
					enabled: true,
				},
				{
					code: '02C01',
					text: (
						<p>
							<B>Difficulty breathing</B> or <B>swallowing</B>
						</p>
					),
					responsePlan: 3,
					codePriority: 1,
					suffixes: [
						{
							suffix: 'I',
							text: <p>Injection administered or advised</p>,
							responsePlan: 3,
							codePriority: 1,
							enabled: true,
						},
						{
							suffix: 'M',
							text: <p>Medication administered or advised</p>,
							responsePlan: 3,
							codePriority: 1,
							enabled: true,
						},
					],
					enabled: true,
				},
				{
					code: '02C02',
					text: (
						<p>
							History of <B>severe allergic reaction</B>
						</p>
					),
					responsePlan: 3,
					codePriority: 2,
					suffixes: [
						{
							suffix: 'I',
							text: <p>Injection administered or advised</p>,
							responsePlan: 3,
							codePriority: 1,
							enabled: true,
						},
						{
							suffix: 'M',
							text: <p>Medication administered or advised</p>,
							responsePlan: 3,
							codePriority: 1,
							enabled: true,
						},
					],
					enabled: true,
				},
			],
		},
		{
			priority: 'D',
			codes: [
				{
					code: '02D00',
					text: <Override />,
					responsePlan: 4,
					codePriority: 0,
					suffixes: [
						{
							suffix: 'I',
							text: <p>Injection administered or advised</p>,
							responsePlan: 4,
							codePriority: 1,
							enabled: true,
						},
						{
							suffix: 'M',
							text: <p>Medication administered or advised</p>,
							responsePlan: 4,
							codePriority: 1,
							enabled: true,
						},
					],
					enabled: true,
				},
				{
					code: '02D01',
					text: (
						<p>
							<B>Not</B> alert
						</p>
					),
					responsePlan: 4,
					codePriority: 1,
					suffixes: [
						{
							suffix: 'I',
							text: <p>Injection administered or advised</p>,
							responsePlan: 4,
							codePriority: 1,
							enabled: true,
						},
						{
							suffix: 'M',
							text: <p>Medication administered or advised</p>,
							responsePlan: 4,
							codePriority: 1,
							enabled: true,
						},
					],
					enabled: true,
				},
				{
					code: '02D02',
					text: (
						<p>
							<Definition>
								DIFFICULTY SPEAKING BETWEEN BREATHS
							</Definition>
						</p>
					),
					responsePlan: 4,
					codePriority: 2,
					suffixes: [
						{
							suffix: 'I',
							text: <p>Injection administered or advised</p>,
							responsePlan: 4,
							codePriority: 1,
							enabled: true,
						},
						{
							suffix: 'M',
							text: <p>Medication administered or advised</p>,
							responsePlan: 4,
							codePriority: 1,
							enabled: true,
						},
					],
					enabled: true,
				},
				{
					code: '02D03',
					text: (
						<p>
							<Definition>SWARMING</Definition> <B>attack</B>{' '}
							<QuestionContext>
								(bees, wasps, hornets, etc.)
							</QuestionContext>
						</p>
					),
					responsePlan: 4,
					codePriority: 3,
					suffixes: [
						{
							suffix: 'I',
							text: <p>Injection administered or advised</p>,
							responsePlan: 4,
							codePriority: 1,
							enabled: true,
						},
						{
							suffix: 'M',
							text: <p>Medication administered or advised</p>,
							responsePlan: 4,
							codePriority: 1,
							enabled: true,
						},
					],
					enabled: true,
				},
				{
					code: '02D04',
					text: (
						<p>
							<B>Snakebite</B>
						</p>
					),
					responsePlan: 4,
					codePriority: 4,
					suffixes: [
						{
							suffix: 'I',
							text: <p>Injection administered or advised</p>,
							responsePlan: 4,
							codePriority: 1,
							enabled: true,
						},
						{
							suffix: 'M',
							text: <p>Medication administered or advised</p>,
							responsePlan: 4,
							codePriority: 1,
							enabled: true,
						},
					],
					enabled: true,
				},
			],
		},
		{
			priority: 'E',
			codes: [
				{
					code: '02E00',
					text: <Override />,
					responsePlan: 5,
					codePriority: 0,
					suffixes: [
						{
							suffix: 'I',
							text: <p>Injection administered or advised</p>,
							responsePlan: 5,
							codePriority: 1,
							enabled: true,
						},
						{
							suffix: 'M',
							text: <p>Medication administered or advised</p>,
							responsePlan: 5,
							codePriority: 1,
							enabled: true,
						},
					],
					enabled: true,
				},
				{
					code: '02E01',
					text: (
						<p>
							<Definition>INEFFECTIVE BREATHING</Definition>
						</p>
					),
					responsePlan: 5,
					codePriority: 0,
					suffixes: [
						{
							suffix: 'I',
							text: <p>Injection administered or advised</p>,
							responsePlan: 5,
							codePriority: 1,
							enabled: true,
						},
						{
							suffix: 'M',
							text: <p>Medication administered or advised</p>,
							responsePlan: 5,
							codePriority: 1,
							enabled: true,
						},
					],
					enabled: true,
				},
			],
		},
	],
	pdis: [
		{
			text: <BeingSent service="EMS" />,
		},
		{
			text: (
				<p>
					<DispatcherText span>
						(Asymptomatic allergic reaction with prescribed medicine
						available)
					</DispatcherText>{' '}
					Keep **pronoun2** medicine <B>readily available</B> and{' '}
					<B>administer</B> it <B>immediately</B> if **pronoun**
					develops any <B>symptoms</B> as advised by **pronoun2**
					doctor.
				</p>
			),
			firstPersonText: (
				<p>
					<DispatcherText span>
						(Asymptomatic allergic reaction with prescribed medicine
						available)
					</DispatcherText>{' '}
					Keep your medicine <B>readily available</B> and{' '}
					<B>administer</B> it <B>immediately</B> if you develop any{' '}
					<B>symptoms</B> as advised by your doctor.
				</p>
			),
		},
		{
			text: (
				<p>
					Tell *pronoun3** <B>not to stand or walk</B> but to{' '}
					<DispatcherText span>
						(No difficulty breathing)
					</DispatcherText>{' '}
					lie/
					<DispatcherText span>
						(Difficulty breathing)
					</DispatcherText>{' '}
					sit down.
				</p>
			),
			firstPersonText: (
				<p>
					Do not stand or walk but{' '}
					<DispatcherText span>
						(No difficulty breathing)
					</DispatcherText>{' '}
					lie/
					<DispatcherText span>
						(Difficulty breathing)
					</DispatcherText>{' '}
					sit down.
				</p>
			),
		},
		{
			text: (
				<p>
					<DispatcherText span>(Non-elapid snakebite)</DispatcherText>{' '}
					Keep **pronoun3** from <B>moving</B> around. Keep the bitten
					area <B>below heart-level</B> if possible. <B>Do not</B>{' '}
					apply <B>ice</B> or a <B>tourniquet</B>. <B>Do not</B> give
					**pronoun3** any <B>alcohol</B> to drink.
				</p>
			),
			firstPersonText: (
				<p>
					<DispatcherText span>(Non-elapid snakebite)</DispatcherText>{' '}
					Don&apos;t move around. Keep the bitten area{' '}
					<B>below heart-level</B> if possible. <B>Do not</B> apply{' '}
					<B>ice</B> or a <B>tourniquet</B>. <B>Do not</B> drink any
					alcohol.
				</p>
			),
		},
	],
	critPdis: [
		{
			text: (
				<p>
					<B>Stay on the line</B> with the caller if patient has a{' '}
					<B>history</B> of <B>severe allergic reaction</B> to the{' '}
					<B>same type</B> of insect or substance or if **pronoun2**
					condition seems <B>unstable</B> or is <B>worsening</B>. If
					an auto-injector has <B>already been used</B> and a second
					dose is available, the <B>second dose should be advised</B>{' '}
					if the patient&apos;s condition has <B>worsened</B> or has{' '}
					<B>not improved</B> after <B>5 minutes</B>.
				</p>
			),
		},
	],
	dlsLinks: [
		{
			text: <p className="font-bold text-red-500">Danger</p>,
			goto: 'X-9',
		},
		{
			text: <p className="font-bold">Unconscious</p>,
			goto: 'NABC-1',
		},
		{
			text: (
				<p>
					<B>INEFFECTIVE BREATHING</B> and <B>Unconscious</B>
				</p>
			),
			goto: 'NABC-1',
		},
		{
			text: (
				<p>
					<B>Epinephrine</B>{' '}
					<span className="text-sm font-light">(Adrenaline)</span>{' '}
					<B>Auto-Injector</B>
				</p>
			),
			goto: 'P-1',
		},
		{
			text: (
				<p>
					<B>Elapid Snakebite</B>
				</p>
			),
			goto: 'AI-1',
		},
		{
			text: (
				<p>
					<B>Stingray/Lionfish</B>
				</p>
			),
			goto: 'AI-2',
		},
		{
			text: (
				<p>
					<B>Jellyfish</B>
				</p>
			),
			goto: 'AI-3',
		},
	],
}
