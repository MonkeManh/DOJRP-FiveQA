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

export const EMS_PROTOCOL_03: EmsProtocol = {
	protocol: 3,
	name: 'Animal Bites / Attacks',
	shortName: 'Animal Bite',
	defaultCode: '03B03',
	definitions: [],
	preSend: ['arrest', 'unconscious'],
	subChiefComplaints: [
		{
			name: 'Animal bite',
			display: 'Animal bite.',
			answerDisplayShort: (
				<AnswerDisplay type="subChiefComplaint">
					Animal bite.
				</AnswerDisplay>
			),
			answerDisplayLong: (
				<AnswerDisplay type="subChiefComplaint">
					This is an animal bite situation.
				</AnswerDisplay>
			),
			displayPriority: 7,
			selectionPriority: 4,
			enabled: true,
		},
		{
			name: 'Animal attack in progress',
			display: 'Animal attack in progress.',
			answerDisplayShort: (
				<AnswerDisplay type="subChiefComplaint">
					Animal attack in progress.
				</AnswerDisplay>
			),
			answerDisplayLong: (
				<AnswerDisplay type="subChiefComplaint">
					There is an animal attack in progress.
				</AnswerDisplay>
			),
			pushCodes: ['03D09'],
			displayPriority: 1,
			selectionPriority: 1,
			send: true,
			enabled: true,
		},
		{
			name: 'MAULING',
			display: 'Mauling.',
			answerDisplayShort: (
				<AnswerDisplay type="subChiefComplaint">Mauling.</AnswerDisplay>
			),
			answerDisplayLong: (
				<AnswerDisplay type="subChiefComplaint">
					This is a mauling situation.
				</AnswerDisplay>
			),
			pushCodes: ['03D08'],
			displayPriority: 5,
			selectionPriority: 2,
		},
		{
			name: 'Multiple animal situation',
			display: 'Multiple animals.',
			answerDisplayShort: (
				<AnswerDisplay type="subChiefComplaint">
					Multiple animals.
				</AnswerDisplay>
			),
			answerDisplayLong: (
				<AnswerDisplay type="subChiefComplaint">
					There are multiple animals involved.
				</AnswerDisplay>
			),
			pushCodes: ['03D08'],
			displayPriority: 5,
			selectionPriority: 3,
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
			elevateDefinition: 'MAULING',
			defaultTab: 'adnl-info',
			answers: [
				{
					answer: 'Animal bite',
					display: 'Animal bite.',
					answerDisplayShort: (
						<AnswerDisplay type="subChiefComplaint">
							Animal bite.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay type="subChiefComplaint">
							This is an animal bite situation.
						</AnswerDisplay>
					),
					displayPriority: 7,
					continue: true,
					enabled: true,
				},
				{
					answer: 'Animal attack in progress',
					display: 'Animal attack in progress.',
					answerDisplayShort: (
						<AnswerDisplay type="subChiefComplaint">
							Animal attack in progress.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay type="subChiefComplaint">
							There is an animal attack in progress.
						</AnswerDisplay>
					),
					pushCodes: ['03D09'],
					displayPriority: 1,
					continue: true,
					send: true,
					enabled: true,
				},
				{
					answer: 'MAULING',
					display: 'Mauling.',
					answerDisplayShort: (
						<AnswerDisplay type="subChiefComplaint">
							Mauling.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay type="subChiefComplaint">
							This is a mauling situation.
						</AnswerDisplay>
					),
					pushCodes: ['03D08'],
					displayPriority: 5,
					continue: true,
					enabled: true,
				},
				{
					answer: 'Multiple animal situation',
					display: 'Multiple animals.',
					answerDisplayShort: (
						<AnswerDisplay type="subChiefComplaint">
							Multiple animals.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay type="subChiefComplaint">
							There are multiple animals involved.
						</AnswerDisplay>
					),
					pushCodes: ['03D08'],
					displayPriority: 5,
					continue: true,
				},
				{
					answer: 'Other animal incident',
					display: 'Other animal incident.',
					answerDisplayShort: (
						<AnswerDisplay type="subChiefComplaint">
							Other animal incident.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay type="subChiefComplaint">
							This is an animal incident that does not fit other
							categories.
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
					<DispatcherText span>(Not obvious)</DispatcherText>{' '}
					<B>When</B> did this <B>happen</B>?
				</p>
			),
			enabled: true,
			questionId: 'whenHappen',
			preRenderInstructs: ({ subChiefComplaint }) => {
				return {
					show: subChiefComplaint !== 'Animal attack in progress',
				}
			},
			preRenderLogic: (
				<p>
					The current <B>sub chief complaint</B> is <B>not</B>{' '}
					<i>Animal attack in progress</i>.
				</p>
			),
			preRenderDeps: ['subChiefComplaint'],
			answers: [
				{
					answer: 'Less than 6 hours ago',
					display: 'Happened now (< 6 hrs).',
					answerDisplayShort: (
						<AnswerDisplay>
							Happened now (&lt; 6 hrs).
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay>
							The incident happened now (&lt; 6 hrs).
						</AnswerDisplay>
					),
					displayPriority: 1,
					continue: true,
					enabled: true,
				},
				{
					answer: 'More than 6 hours ago',
					display: 'Happened earlier (> 6 hrs).',
					answerDisplayShort: (
						<AnswerDisplay>
							Happened earlier (&gt; 6 hrs).
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay>
							The incident happened earlier (&gt; 6 hrs).
						</AnswerDisplay>
					),
					pushCodes: ['03A03'],
					displayPriority: 1,
					continue: true,
					enabled: true,
				},
				{
					answer: 'Unknown',
					display: 'Unk when incident happened.',
					answerDisplayShort: (
						<AnswerDisplay>
							Unk when incident happened.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay>
							It&apos;s unknown when the incident happened.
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
				<DangerText>
					What <B>kind</B> of <B>animal</B> is it?
				</DangerText>
			),
			enabled: true,
			questionId: 'animalType',
			elevateDefinition: 'EXOTIC',
			defaultTab: 'adnl-info',
			answers: [
				{
					answer: 'EXOTIC animal:',
					display: 'EXOTIC animal: {input}',
					answerDisplayShort: (
						<AnswerDisplay type="safety">
							EXOTIC animal:{' '}
							<DispatcherText span>**input**</DispatcherText>
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay type="safety">
							The incident involves an EXOTIC animal:{' '}
							<DispatcherText span>**input**</DispatcherText>
						</AnswerDisplay>
					),
					pushCodes: ['03D07'],
					displayPriority: 5,
					continue: true,
					input: true,
					enabled: true,
				},
				{
					answer: 'Large animal:',
					display: 'Large animal: {input}',
					answerDisplayShort: (
						<AnswerDisplay type="safety">
							Large animal:{' '}
							<DispatcherText span>**input**</DispatcherText>
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay type="safety">
							The incident involves a large animal:{' '}
							<DispatcherText span>**input**</DispatcherText>
						</AnswerDisplay>
					),
					pushCodes: ['03D06'],
					displayPriority: 5,
					continue: true,
					input: true,
					enabled: true,
				},
				{
					answer: 'Dog',
					display: 'Dog.',
					answerDisplayShort: (
						<AnswerDisplay type="safety">Dog.</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay type="safety">
							The incident involves a dog.
						</AnswerDisplay>
					),
					displayPriority: 5,
					continue: true,
					enabled: true,
				},
				{
					answer: 'Cat',
					display: 'Cat.',
					answerDisplayShort: (
						<AnswerDisplay type="safety">Cat.</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay type="safety">
							The incident involves a cat.
						</AnswerDisplay>
					),
					displayPriority: 5,
					continue: true,
					enabled: true,
				},
				{
					answer: 'Insect, spider, or snake',
					display: 'Insect, spider, or snake.',
					answerDisplayShort: (
						<AnswerDisplay type="safety">
							Insect, spider, or snake.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay type="safety">
							The incident involves an insect, spider, or snake.
						</AnswerDisplay>
					),
					displayPriority: 5,
					shuntTo: 2,
					enabled: true,
				},
				{
					answer: 'Other animal (not large or EXOTIC):',
					display: 'Other animal (not large or EXOTIC): {input}',
					answerDisplayShort: (
						<AnswerDisplay type="safety">
							Other animal (not large or EXOTIC):{' '}
							<DispatcherText span>**input**</DispatcherText>
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay type="safety">
							The incident involves another animal that is not
							large or EXOTIC:{' '}
							<DispatcherText span>**input**</DispatcherText>
						</AnswerDisplay>
					),
					displayPriority: 5,
					continue: true,
					input: true,
					enabled: true,
				},
				{
					answer: 'Unknown',
					display: 'Unk type of animal.',
					answerDisplayShort: (
						<AnswerDisplay type="safety">
							Unk type of animal.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay type="safety">
							The type of animal involved is unknown.
						</AnswerDisplay>
					),
					pushCodes: ['03B03'],
					displayPriority: 5,
					continue: true,
					enabled: true,
				},
			],
		},

		{
			text: (
				<DangerText>
					<B>Where</B> is the animal <B>now</B>?
				</DangerText>
			),
			enabled: true,
			questionId: 'animalLocation',
			answers: [
				{
					answer: 'Nearby',
					display: 'Animal is nearby.',
					answerDisplayShort: (
						<AnswerDisplay type="safety">
							Animal is nearby.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay type="safety">
							The animal is still nearby.
						</AnswerDisplay>
					),
					displayPriority: 6,
					continue: true,
					enabled: true,
				},
				{
					answer: 'Contained',
					display: 'Animal is contained.',
					answerDisplayShort: (
						<AnswerDisplay type="safety">
							Animal is contained.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay type="safety">
							The animal is contained.
						</AnswerDisplay>
					),
					displayPriority: 6,
					continue: true,
					enabled: true,
				},
				{
					answer: 'Still attacking',
					display: 'Animal is still attacking.',
					answerDisplayShort: (
						<AnswerDisplay type="safety">
							Animal is still attacking.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay type="safety">
							The animal is still attacking.
						</AnswerDisplay>
					),
					pushCodes: ['03D09'],
					displayPriority: 1,
					send: true,
					continue: true,
					enabled: true,
				},
				{
					answer: 'Gone',
					display: 'Animal is gone.',
					answerDisplayShort: (
						<AnswerDisplay type="safety">
							Animal is gone.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay type="safety">
							The animal is gone.
						</AnswerDisplay>
					),
					displayPriority: 6,
					continue: true,
					enabled: true,
				},
				{
					answer: 'Specific location:',
					display: 'Location of animal: {input}',
					answerDisplayShort: (
						<AnswerDisplay type="safety">
							Animal location:{' '}
							<DispatcherText span>**input**</DispatcherText>
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay type="safety">
							The animal is at the following location:{' '}
							<DispatcherText span>**input**</DispatcherText>
						</AnswerDisplay>
					),
					displayPriority: 6,
					continue: true,
					input: true,
					enabled: true,
				},
				{
					answer: 'Unknown',
					display: 'Unk where animal is.',
					answerDisplayShort: (
						<AnswerDisplay type="safety">
							Unk where animal is.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay type="safety">
							It&apos;s unknown where the animal is.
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
					Is there any{' '}
					<B>
						<Definition>SERIOUS</Definition> bleeding
					</B>{' '}
					<QuestionContext textSize="base">
						(spurting or pouring)
					</QuestionContext>
					?
				</p>
			),
			enabled: true,
			questionId: 'seriousBleeding',
			elevateDefinition: 'seriousBleeding',
			defaultTab: 'adnl-info',
			answers: [
				{
					answer: 'No bleeding',
					display: 'No bleeding.',
					answerDisplayShort: (
						<AnswerDisplay>No bleeding.</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay>There is no bleeding.</AnswerDisplay>
					),
					displayPriority: 8,
					endIfUnco: true,
					continue: true,
					enabled: true,
				},
				{
					answer: 'Some bleeding, not SERIOUS',
					display: 'Some bleeding, not serious.',
					answerDisplayShort: (
						<AnswerDisplay>
							Some bleeding, not serious.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay>
							There is some bleeding, but it is not SERIOUS.
						</AnswerDisplay>
					),
					displayPriority: 8,
					endIfUnco: true,
					continue: true,
					enabled: true,
				},
				{
					answer: 'SERIOUS bleeding',
					display: 'SERIOUS bleeding.',
					answerDisplayShort: (
						<AnswerDisplay type="prioritySx">
							SERIOUS bleeding.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay type="prioritySx">
							There is SERIOUS bleeding.
						</AnswerDisplay>
					),
					pushCodes: ['03B02'],
					displayPriority: 8,
					endIfUnco: true,
					continue: true,
					enabled: true,
				},
				{
					answer: 'Not bleeding now',
					display: 'Not bleeding now.',
					answerDisplayShort: (
						<AnswerDisplay>Not bleeding now.</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay>
							**pronoun** is not bleeding now.
						</AnswerDisplay>
					),
					displayPriority: 8,
					endIfUnco: true,
					continue: true,
					enabled: true,
				},
				{
					answer: 'Unknown',
					display: 'Unk if serious bleeding.',
					answerDisplayShort: (
						<AnswerDisplay>Unk if serious bleeding.</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay>
							It&apos;s unknown if there is SERIOUS bleeding.
						</AnswerDisplay>
					),
					pushCodes: ['03B03'],
					displayPriority: 8,
					endIfUnco: true,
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
					pushCodes: ['03D03'],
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
					pushCodes: ['03B03'],
					displayPriority: 8,
					continue: true,
					enabled: true,
				},
			],
		},

		{
			text: (
				<p>
					What <B>part</B> of the body was <B>injured/bitten</B>?
				</p>
			),
			enabled: true,
			questionId: 'injuredBodyPart',
			elevateDefinition: [
				'dangBodyArea',
				'possDangBodyArea',
				'notDangBodyArea',
			],
			defaultTab: 'adnl-info',
			answers: [
				{
					answer: 'Chest',
					display: 'Chest inj.',
					answerDisplayShort: (
						<AnswerDisplay type="prioritySx">
							Chest inj.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay type="prioritySx">
							**pronoun** has an injury to the chest.
						</AnswerDisplay>
					),
					displayPriority: 2,
					continue: true,
					enabled: true,
				},
				{
					answer: 'Head',
					display: 'Head inj.',
					answerDisplayShort: (
						<AnswerDisplay type="prioritySx">
							Head inj.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay type="prioritySx">
							**pronoun** has an injury to the head.
						</AnswerDisplay>
					),
					displayPriority: 2,
					continue: true,
					enabled: true,
				},
				{
					answer: 'Neck',
					display: 'Neck inj.',
					answerDisplayShort: (
						<AnswerDisplay type="prioritySx">
							Neck inj.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay type="prioritySx">
							**pronoun** has an injury to the neck.
						</AnswerDisplay>
					),
					displayPriority: 2,
					continue: true,
					enabled: true,
				},
				{
					answer: 'DANGEROUS body area',
					display: 'DANGEROUS area inj.',
					answerDisplayShort: (
						<AnswerDisplay type="prioritySx">
							DANGEROUS area inj.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay type="prioritySx">
							**pronoun** has an injury to a DANGEROUS body area.
						</AnswerDisplay>
					),
					displayPriority: 2,
					continue: true,
					enabled: true,
				},
				{
					answer: 'POSSIBLY DANGEROUS body area (not Chest/Head/Neck)',
					display: 'POSSIBLY DANGEROUS area inj.',
					answerDisplayShort: (
						<AnswerDisplay type="prioritySx">
							POSSIBLY DANGEROUS area inj.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay type="prioritySx">
							**pronoun** has an injury to a POSSIBLY DANGEROUS
							body area that is not the chest, head, or neck.
						</AnswerDisplay>
					),
					displayPriority: 2,
					continue: true,
					enabled: true,
				},
				{
					answer: 'NOT DANGEROUS body area',
					display: 'NOT DANGEROUS area inj.',
					answerDisplayShort: (
						<AnswerDisplay type="prioritySx">
							NOT DANGEROUS area inj.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay type="prioritySx">
							**pronoun** has an injury to a NOT DANGEROUS body
							area.
						</AnswerDisplay>
					),
					displayPriority: 2,
					continue: true,
					enabled: true,
				},
				{
					answer: 'Unknown area',
					display: 'Unk body area inj.',
					answerDisplayShort: (
						<AnswerDisplay type="prioritySx">
							Unk body area inj.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay type="prioritySx">
							**pronoun** has an injury to an unknown body area.
						</AnswerDisplay>
					),
					pushCodes: ['03B01'],
					displayPriority: 2,
					continue: true,
					enabled: true,
				},
			],
		},

		{
			text: (
				<p>
					Is **pronoun** having any <B>difficulty breathing</B>?
				</p>
			),
			firstPersonText: (
				<DispatcherText>
					<DispatchIndicator /> Is the caller having any difficulty
					breathing?
				</DispatcherText>
			),
			enabled: true,
			questionId: 'diffBreathing',
			preRenderInstructs: ({ answers }) => {
				const bodyAreaInj = answers.find(
					(a) => a.questionId === 'injuredBodyPart'
				)?.answer
				return {
					show:
						bodyAreaInj === 'Chest' ||
						bodyAreaInj === 'Neck' ||
						bodyAreaInj === 'Head',
				}
			},
			preRenderLogic: (
				<p>
					The body area injured is the <B>chest</B>, <B>neck</B>, or{' '}
					<B>head</B>.
				</p>
			),
			preRenderDeps: ['answers'],
			answers: [
				{
					answer: 'No',
					display: 'No diff breathing.',
					answerDisplayShort: (
						<AnswerDisplay>No diff breathing.</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay>
							**pronoun** is not having any difficulty breathing.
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
					pushCodes: ['03D04'],
					displayPriority: 10,
					continue: true,
					enabled: true,
				},
				{
					answer: 'Unknown',
					display: 'Unk if diff breathing.',
					answerDisplayShort: (
						<AnswerDisplay>Unk if diff breathing.</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay>
							It&apos;s unknown if **pronoun** is having
							difficulty breathing.
						</AnswerDisplay>
					),
					pushCodes: ['03D04'],
					displayPriority: 10,
					continue: true,
					enabled: true,
				},
			],
		},

		{
			text: (
				<DispatcherText>
					<DispatchIndicator /> Select the DANGEROUS body area.
				</DispatcherText>
			),
			enabled: true,
			questionId: 'dangBodyArea',
			preRenderInstructs: ({ answers }) => {
				const bodyAreaInj = answers.find(
					(a) => a.questionId === 'injuredBodyPart'
				)?.answer
				return { show: bodyAreaInj === 'DANGEROUS body area' }
			},
			preRenderLogic: (
				<p>
					The body area injured is a{' '}
					<Definition>DANGEROUS</Definition> body area.
				</p>
			),
			preRenderDeps: ['answers'],
			answers: [
				{
					answer: 'Armpit',
					display: 'DANG body area: armpit.',
					answerDisplayShort: (
						<AnswerDisplay type="prioritySx">
							DANG body area: armpit.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay type="prioritySx">
							The DANGEROUS body area injured is the armpit.
						</AnswerDisplay>
					),
					displayPriority: 3,
					continue: true,
					enabled: true,
				},
				{
					answer: 'Groin',
					display: 'DANG body area: groin.',
					answerDisplayShort: (
						<AnswerDisplay type="prioritySx">
							DANG body area: groin.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay type="prioritySx">
							The DANGEROUS body area injured is the groin.
						</AnswerDisplay>
					),
					displayPriority: 3,
					continue: true,
					enabled: true,
				},
				{
					answer: 'None of these',
					display: "No DANG body area ID'd.",
					answerDisplayShort: (
						<AnswerDisplay type="prioritySx">
							No DANG body area ID&apos;d.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay type="prioritySx">
							No specific DANGEROUS body area has been identified.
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
				<DispatcherText>
					<DispatchIndicator /> Select the POSSIBLY DANGEROUS body
					area.
				</DispatcherText>
			),
			enabled: true,
			questionId: 'possDangBodyArea',
			preRenderInstructs: ({ answers }) => {
				const bodyAreaInj = answers.find(
					(a) => a.questionId === 'injuredBodyPart'
				)?.answer
				const dangArea = answers.find(
					(a) => a.questionId === 'dangBodyArea'
				)?.answer
				return {
					show:
						bodyAreaInj ===
							'POSSIBLY DANGEROUS body area (not Chest/Head/Neck)' ||
						dangArea === 'None of these',
				}
			},
			preRenderLogic: (
				<p>
					The body area injured is a{' '}
					<Definition>POSSIBLY DANGEROUS</Definition> body area that
					is not the chest, head, or neck, or no specific{' '}
					<Definition>DANGEROUS</Definition> body area has been
					identified.
				</p>
			),
			preRenderDeps: ['answers'],
			answers: [
				{
					answer: 'Abdomen',
					display: 'POSSIBLY DANG body area: abdomen.',
					answerDisplayShort: (
						<AnswerDisplay type="prioritySx">
							POSSIBLY DANG body area: abdomen.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay type="prioritySx">
							The POSSIBLY DANGEROUS body area injured is the
							abdomen.
						</AnswerDisplay>
					),
					displayPriority: 3,
					continue: true,
					enabled: true,
				},
				{
					answer: 'Amputation (excluding finger/toe)',
					display:
						'POSSIBLY DANG body area: amputation (excl finger/toe).',
					answerDisplayShort: (
						<AnswerDisplay type="prioritySx">
							POSSIBLY DANG body area: amputation (excl
							finger/toe).
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay type="prioritySx">
							The POSSIBLY DANGEROUS body area injured is an
							amputation that does not include a finger or toe.
						</AnswerDisplay>
					),
					displayPriority: 3,
					continue: true,
					enabled: true,
				},
				{
					answer: 'Back',
					display: 'POSSIBLY DANG body area: back.',
					answerDisplayShort: (
						<AnswerDisplay type="prioritySx">
							POSSIBLY DANG body area: back.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay type="prioritySx">
							The POSSIBLY DANGEROUS body area injured is the
							back.
						</AnswerDisplay>
					),
					displayPriority: 3,
					continue: true,
					enabled: true,
				},
				{
					answer: 'Chest (breathing normally)',
					display: 'POSSIBLY DANG body area: chest (breathing nlly).',
					answerDisplayShort: (
						<AnswerDisplay type="prioritySx">
							POSSIBLY DANGEROUS body area: chest (breathing
							nlly).
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay type="prioritySx">
							The POSSIBLY DANGEROUS body area injured is the
							chest, but the patient is breathing normally.
						</AnswerDisplay>
					),
					displayPriority: 3,
					continue: true,
					enabled: true,
				},
				{
					answer: 'Genitalia',
					display: 'POSSIBLY DANG body area: genitalia.',
					answerDisplayShort: (
						<AnswerDisplay type="prioritySx">
							POSSIBLY DANGEROUS body area: genitalia.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay type="prioritySx">
							The POSSIBLY DANGEROUS body area injured is the
							genitalia.
						</AnswerDisplay>
					),
					displayPriority: 3,
					continue: true,
					enabled: true,
				},
				{
					answer: 'Head (alert)',
					display: 'POSSIBLY DANG body area: head (alert).',
					answerDisplayShort: (
						<AnswerDisplay type="prioritySx">
							POSSIBLY DANGEROUS body area: head (alert).
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay type="prioritySx">
							The POSSIBLY DANGEROUS body area injured is the
							head, but the patient is alert.
						</AnswerDisplay>
					),
					displayPriority: 3,
					continue: true,
					enabled: true,
				},
				{
					answer: 'Leg, upper (obvious deformity)',
					display:
						'POSSIBLY DANG body area: leg, upper (obvious deformity).',
					answerDisplayShort: (
						<AnswerDisplay type="prioritySx">
							POSSIBLY DANGEROUS body area: leg, upper (obvious
							deformity).
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay type="prioritySx">
							The POSSIBLY DANGEROUS body area injured is the
							upper leg, and there is an obvious deformity.
						</AnswerDisplay>
					),
					displayPriority: 3,
					continue: true,
					enabled: true,
				},
				{
					answer: 'Neck (breathing normally)',
					display: 'POSSIBLY DANG body area: neck (breathing nlly).',
					answerDisplayShort: (
						<AnswerDisplay type="prioritySx">
							POSSIBLY DANGEROUS body area: neck (breathing nlly).
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay type="prioritySx">
							The POSSIBLY DANGEROUS body area injured is the
							neck, but the patient is breathing normally.
						</AnswerDisplay>
					),
					displayPriority: 3,
					continue: true,
					enabled: true,
				},
				{
					answer: 'None of these',
					display: "No POSSIBLY DANG body area ID'd.",
					answerDisplayShort: (
						<AnswerDisplay type="prioritySx">
							No POSSIBLY DANG body area ID&apos;d.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay type="prioritySx">
							No specific POSSIBLY DANGEROUS body area has been
							identified.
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
				<DispatcherText>
					<DispatchIndicator /> Select the NOT DANGEROUS body area.
				</DispatcherText>
			),
			enabled: true,
			questionId: 'notDangBodyArea',
			preRenderInstructs: ({ answers }) => {
				const bodyAreaInj = answers.find(
					(a) => a.questionId === 'injuredBodyPart'
				)?.answer
				const possDangArea = answers.find(
					(a) => a.questionId === 'possDangBodyArea'
				)?.answer
				return {
					show:
						bodyAreaInj === 'NOT DANGEROUS body area' ||
						possDangArea === 'None of these',
				}
			},
			preRenderLogic: (
				<p>
					The body area injured is a{' '}
					<Definition>NOT DANGEROUS</Definition> body area, or no
					specific <Definition>POSSIBLY DANGEROUS</Definition> body
					area has been identified.
				</p>
			),
			preRenderDeps: ['answers'],
			answers: [
				{
					answer: 'Ankle',
					display: 'NOT DANG body area: ankle.',
					answerDisplayShort: (
						<AnswerDisplay type="prioritySx">
							NOT DANG body area: ankle.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay type="prioritySx">
							The NOT DANGEROUS body area injured is the ankle.
						</AnswerDisplay>
					),
					displayPriority: 3,
					continue: true,
					enabled: true,
				},
				{
					answer: 'Arm, upper*',
					display: 'NOT DANG body area: arm, upper.',
					answerDisplayShort: (
						<AnswerDisplay type="prioritySx">
							NOT DANG body area: arm, upper.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay type="prioritySx">
							The NOT DANGEROUS body area injured is the upper
							arm.
						</AnswerDisplay>
					),
					displayPriority: 3,
					continue: true,
					enabled: true,
				},
				{
					answer: 'Collar bone (clavicle)',
					display: 'NOT DANG body area: collar bone.',
					answerDisplayShort: (
						<AnswerDisplay type="prioritySx">
							NOT DANG body area: collar bone.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay type="prioritySx">
							The NOT DANGEROUS body area injured is the collar
							bone (clavicle).
						</AnswerDisplay>
					),
					displayPriority: 3,
					continue: true,
					enabled: true,
				},
				{
					answer: 'Elbow*',
					display: 'NOT DANG body area: elbow.',
					answerDisplayShort: (
						<AnswerDisplay type="prioritySx">
							NOT DANG body area: elbow.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay type="prioritySx">
							The NOT DANGEROUS body area injured is the elbow.
						</AnswerDisplay>
					),
					displayPriority: 3,
					continue: true,
					enabled: true,
				},
				{
					answer: 'Finger',
					display: 'NOT DANG body area: finger.',
					answerDisplayShort: (
						<AnswerDisplay type="prioritySx">
							NOT DANG body area: finger.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay type="prioritySx">
							The NOT DANGEROUS body area injured is a finger.
						</AnswerDisplay>
					),
					displayPriority: 3,
					continue: true,
					enabled: true,
				},
				{
					answer: 'Foot',
					display: 'NOT DANG body area: foot.',
					answerDisplayShort: (
						<AnswerDisplay type="prioritySx">
							NOT DANG body area: foot.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay type="prioritySx">
							The NOT DANGEROUS body area injured is the foot.
						</AnswerDisplay>
					),
					displayPriority: 3,
					continue: true,
					enabled: true,
				},
				{
					answer: 'Forearm',
					display: 'NOT DANG body area: forearm.',
					answerDisplayShort: (
						<AnswerDisplay type="prioritySx">
							NOT DANG body area: forearm.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay type="prioritySx">
							The NOT DANGEROUS body area injured is the forearm.
						</AnswerDisplay>
					),
					displayPriority: 3,
					continue: true,
					enabled: true,
				},
				{
					answer: 'Hand',
					display: 'NOT DANG body area: hand.',
					answerDisplayShort: (
						<AnswerDisplay type="prioritySx">
							NOT DANG body area: hand.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay type="prioritySx">
							The NOT DANGEROUS body area injured is the hand.
						</AnswerDisplay>
					),
					displayPriority: 3,
					continue: true,
					enabled: true,
				},
				{
					answer: 'Hip/Pelvis',
					display: 'NOT DANG body area: hip/pelvis.',
					answerDisplayShort: (
						<AnswerDisplay type="prioritySx">
							NOT DANG body area: hip/pelvis.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay type="prioritySx">
							The NOT DANGEROUS body area injured is the hip or
							pelvis.
						</AnswerDisplay>
					),
					displayPriority: 3,
					continue: true,
					enabled: true,
				},
				{
					answer: 'Knee*',
					display: 'NOT DANG body area: knee.',
					answerDisplayShort: (
						<AnswerDisplay type="prioritySx">
							NOT DANG body area: knee.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay type="prioritySx">
							The NOT DANGEROUS body area injured is the knee.
						</AnswerDisplay>
					),
					displayPriority: 3,
					continue: true,
					enabled: true,
				},
				{
					answer: 'Leg, lower',
					display: 'NOT DANG body area: leg, lower.',
					answerDisplayShort: (
						<AnswerDisplay type="prioritySx">
							NOT DANG body area: leg, lower.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay type="prioritySx">
							The NOT DANGEROUS body area injured is the lower
							leg.
						</AnswerDisplay>
					),
					displayPriority: 3,
					continue: true,
					enabled: true,
				},
				{
					answer: 'Leg, upper (without deformity)',
					display:
						'NOT DANG body area: leg, upper (without deformity).',
					answerDisplayShort: (
						<AnswerDisplay type="prioritySx">
							NOT DANG body area: leg, upper (without deformity).
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay type="prioritySx">
							The NOT DANGEROUS body area injured is the upper
							leg, and there is no deformity.
						</AnswerDisplay>
					),
					displayPriority: 3,
					continue: true,
					enabled: true,
				},
				{
					answer: 'Shoulder',
					display: 'NOT DANG body area: shoulder.',
					answerDisplayShort: (
						<AnswerDisplay type="prioritySx">
							NOT DANG body area: shoulder.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay type="prioritySx">
							The NOT DANGEROUS body area injured is the shoulder.
						</AnswerDisplay>
					),
					displayPriority: 3,
					continue: true,
					enabled: true,
				},
				{
					answer: 'Toe',
					display: 'NOT DANG body area: toe.',
					answerDisplayShort: (
						<AnswerDisplay type="prioritySx">
							NOT DANG body area: toe.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay type="prioritySx">
							The NOT DANGEROUS body area injured is a toe.
						</AnswerDisplay>
					),
					displayPriority: 3,
					continue: true,
					enabled: true,
				},
				{
					answer: 'Wrist',
					display: 'NOT DANG body area: wrist.',
					answerDisplayShort: (
						<AnswerDisplay type="prioritySx">
							NOT DANG body area: wrist.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay type="prioritySx">
							The NOT DANGEROUS body area injured is the wrist.
						</AnswerDisplay>
					),
					displayPriority: 3,
					continue: true,
					enabled: true,
				},
				{
					answer: 'None of these',
					display: "No NOT DANG body area ID'd.",
					answerDisplayShort: (
						<AnswerDisplay type="prioritySx">
							No NOT DANG body area ID&apos;d.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay type="prioritySx">
							No specific NOT DANGEROUS body area has been
							identified.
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
					Is it <B>obviously</B> bent <B>out of shape</B>?
				</p>
			),
			enabled: true,
			questionId: 'obviousDeformity',
			preRenderInstructs: ({ answers }) => {
				const notDangArea = answers.find(
					(a) => a.questionId === 'notDangBodyArea'
				)?.answer
				if (!notDangArea) return { show: false }
				return {
					show:
						notDangArea === 'Leg, upper (without deformity)' ||
						notDangArea?.includes('*'),
				}
			},
			preRenderLogic: (
				<p>
					The <Definition>NOT DANGEROUS</Definition> body area injured
					is the <i>upper leg without deformity</i> or is marked *.
				</p>
			),
			preRenderDeps: ['answers'],
			answers: [
				{
					answer: 'No',
					answerDisplayShort: (
						<AnswerDisplay>No obvious deformity.</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay>
							There is no obvious deformity.
						</AnswerDisplay>
					),
					displayPriority: 3,
					continue: true,
					enabled: true,
				},
				{
					answer: 'Yes',
					display: 'Limb obviously bent out of shape.',
					answerDisplayShort: (
						<AnswerDisplay type="prioritySx">
							Limb obviously bent out of shape.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay type="prioritySx">
							The limb is obviously bent out of shape.
						</AnswerDisplay>
					),
					displayPriority: 3,
					continue: true,
					enabled: true,
				},
				{
					answer: 'Unknown',
					display: 'Unk if limb obviously bent out of shape.',
					answerDisplayShort: (
						<AnswerDisplay>
							Unk if limb obviously bent out of shape.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay>
							It&apos;s unknown if the limb is obviously bent out
							of shape.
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
					What <B>kind</B> of <B>injuries</B> does **pronoun** have?
				</p>
			),
			firstPersonText: (
				<p>
					What <B>kind</B> of <B>injuries</B> do you have?
				</p>
			),
			enabled: true,
			questionId: 'injuryType',
			elevateDefinition: ['superficial', 'severeInj'],
			defaultTab: 'adnl-info',
			answers: [
				{
					answer: 'SUPERFICIAL',
					display: 'Superficial injuries.',
					answerDisplayShort: (
						<AnswerDisplay>Superficial injuries.</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay>
							**pronoun** has superficial injuries.
						</AnswerDisplay>
					),
					selectionInstructs: ({ answers }) => {
						const bodyAreaInj = answers.find(
							(a) => a.questionId === 'injuredBodyPart'
						)?.answer
						const diffBreathing = answers.find(
							(a) => a.questionId === 'diffBreathing'
						)?.answer
						const dangArea = answers.find(
							(a) => a.questionId === 'dangBodyArea'
						)?.answer
						const possDangArea = answers.find(
							(a) => a.questionId === 'possDangBodyArea'
						)?.answer
						const notDangArea = answers.find(
							(a) => a.questionId === 'notDangBodyArea'
						)?.answer
						const obviousDeformity = answers.find(
							(a) => a.questionId === 'obviousDeformity'
						)?.answer
						if (
							(bodyAreaInj === 'Chest' ||
								bodyAreaInj === 'Neck' ||
								bodyAreaInj === 'Head') &&
							diffBreathing === 'No'
						) {
							return { pushCodes: ['03A04'] }
						} else if (
							bodyAreaInj === 'DANGEROUS body area' &&
							dangArea !== 'None of these'
						) {
							return { pushCodes: ['03A04'] }
						} else if (
							bodyAreaInj ===
								'POSSIBLY DANGEROUS body area (not Chest/Head/Neck)' &&
							possDangArea !== 'None of these'
						) {
							return { pushCodes: ['03A04'] }
						} else if (
							bodyAreaInj === 'NOT DANGEROUS body area' &&
							notDangArea !== 'None of these'
						) {
							if (obviousDeformity && obviousDeformity !== 'No') {
								return { pushCodes: ['03A01'] }
							} else {
								return { pushCodes: ['03A04'] }
							}
						} else {
							return { pushCodes: ['03B03'] }
						}
					},
					displayPriority: 4,
					continue: true,
					enabled: true,
				},
				{
					answer: 'SEVERE',
					display: 'Severe injuries.',
					answerDisplayShort: (
						<AnswerDisplay type="prioritySx">
							Severe injuries.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay type="prioritySx">
							**pronoun** has severe injuries.
						</AnswerDisplay>
					),
					pushCodes: ['03D08'],
					displayPriority: 4,
					continue: true,
					enabled: true,
				},
				{
					answer: 'Not SUPERFICIAL or SEVERE',
					display: 'Injs other than superficial or severe.',
					answerDisplayShort: (
						<AnswerDisplay>
							Injs other than superficial or severe.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay>
							**pronoun** has injuries that are neither
							superficial nor severe.
						</AnswerDisplay>
					),
					selectionInstructs: ({ answers }) => {
						const bodyAreaInj = answers.find(
							(a) => a.questionId === 'injuredBodyPart'
						)?.answer
						const diffBreathing = answers.find(
							(a) => a.questionId === 'diffBreathing'
						)?.answer
						const dangArea = answers.find(
							(a) => a.questionId === 'dangBodyArea'
						)?.answer
						const possDangArea = answers.find(
							(a) => a.questionId === 'possDangBodyArea'
						)?.answer
						const notDangArea = answers.find(
							(a) => a.questionId === 'notDangBodyArea'
						)?.answer
						const obviousDeformity = answers.find(
							(a) => a.questionId === 'obviousDeformity'
						)?.answer
						if (
							(bodyAreaInj === 'Chest' ||
								bodyAreaInj === 'Neck' ||
								bodyAreaInj === 'Head') &&
							diffBreathing === 'No'
						) {
							return { pushCodes: ['03B01'] }
						} else if (
							bodyAreaInj === 'DANGEROUS body area' &&
							dangArea !== 'None of these'
						) {
							return { pushCodes: ['03D05'] }
						} else if (
							bodyAreaInj ===
								'POSSIBLY DANGEROUS body area (not Chest/Head/Neck)' &&
							possDangArea !== 'None of these'
						) {
							return { pushCodes: ['03B01'] }
						} else if (
							bodyAreaInj === 'NOT DANGEROUS body area' &&
							notDangArea !== 'None of these'
						) {
							if (obviousDeformity && obviousDeformity !== 'No') {
								if (
									notDangArea ===
									'Leg, upper (without deformity)'
								) {
									return { pushCodes: ['03B01'] }
								} else {
									return { pushCodes: ['03A01'] }
								}
							} else {
								return { pushCodes: ['03A02'] }
							}
						} else {
							return { pushCodes: ['03B03'] }
						}
					},
					displayPriority: 4,
					continue: true,
					enabled: true,
				},
				{
					answer: 'Unknown',
					display: 'Unk type of injuries.',
					answerDisplayShort: (
						<AnswerDisplay>Unk type of injuries.</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay>
							It&apos;s unknown what type of injuries **pronoun**
							has.
						</AnswerDisplay>
					),
					selectionInstructs: ({ answers }) => {
						const bodyAreaInj = answers.find(
							(a) => a.questionId === 'injuredBodyPart'
						)?.answer
						const diffBreathing = answers.find(
							(a) => a.questionId === 'diffBreathing'
						)?.answer
						const dangArea = answers.find(
							(a) => a.questionId === 'dangBodyArea'
						)?.answer
						const possDangArea = answers.find(
							(a) => a.questionId === 'possDangBodyArea'
						)?.answer
						const notDangArea = answers.find(
							(a) => a.questionId === 'notDangBodyArea'
						)?.answer
						const obviousDeformity = answers.find(
							(a) => a.questionId === 'obviousDeformity'
						)?.answer
						if (
							(bodyAreaInj === 'Chest' ||
								bodyAreaInj === 'Neck' ||
								bodyAreaInj === 'Head') &&
							diffBreathing === 'No'
						) {
							return { pushCodes: ['03B01'] }
						} else if (
							bodyAreaInj === 'DANGEROUS body area' &&
							dangArea !== 'None of these'
						) {
							return { pushCodes: ['03D05'] }
						} else if (
							bodyAreaInj ===
								'POSSIBLY DANGEROUS body area (not Chest/Head/Neck)' &&
							possDangArea !== 'None of these'
						) {
							return { pushCodes: ['03B01'] }
						} else if (
							bodyAreaInj === 'NOT DANGEROUS body area' &&
							notDangArea !== 'None of these'
						) {
							if (obviousDeformity && obviousDeformity !== 'No') {
								if (
									notDangArea ===
									'Leg, upper (without deformity)'
								) {
									return { pushCodes: ['03B01'] }
								} else {
									return { pushCodes: ['03A01'] }
								}
							} else {
								return { pushCodes: ['03A02'] }
							}
						} else {
							return { pushCodes: ['03B03'] }
						}
					},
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
					code: '03A01',
					text: (
						<p>
							<B>Marked</B> (*){' '}
							<Definition>NOT DANGEROUS</Definition> body area
							with <B>deformity</B>
						</p>
					),
					responsePlan: 1,
					codePriority: 3,
					enabled: true,
				},
				{
					code: '03A02',
					text: (
						<p>
							<Definition>NOT DANGEROUS</Definition> body area
						</p>
					),
					responsePlan: 1,
					codePriority: 4,
					enabled: true,
				},
				{
					code: '03A03',
					text: (
						<p>
							<Definition>NON-RECENT</Definition>{' '}
							<QuestionContext textSize="sm">
								(&gt;= 6hrs)
							</QuestionContext>{' '}
							injuries{' '}
							<QuestionContext textSize="sm">
								(<B>without</B> priority symptoms)
							</QuestionContext>
						</p>
					),
					responsePlan: 1,
					codePriority: 1,
					enabled: true,
				},
				{
					code: '03A04',
					text: (
						<p>
							<Definition>SUPERFICIAL</Definition> injuries
						</p>
					),
					responsePlan: 1,
					codePriority: 2,
					enabled: true,
				},
			],
		},
		{
			priority: 'B',
			codes: [
				{
					code: '03B00',
					text: <Override />,
					responsePlan: 2,
					codePriority: 0,
					enabled: true,
				},
				{
					code: '03B01',
					text: (
						<p>
							<Definition>POSSIBLY DANGEROUS</Definition> body
							area
						</p>
					),
					responsePlan: 2,
					codePriority: 1,
					enabled: true,
				},
				{
					code: '03B02',
					text: (
						<p>
							<Definition>SERIOUS</Definition> hemorrhage
						</p>
					),
					responsePlan: 2,
					codePriority: 2,
					enabled: true,
				},
				{
					code: '03B03',
					text: (
						<p>
							<B>Unknown</B> status/<B>Other</B> codes{' '}
							<B>not applicable</B>
						</p>
					),
					responsePlan: 2,
					codePriority: 3,
					enabled: true,
				},
			],
		},
		{
			priority: 'D',
			codes: [
				{
					code: '03D00',
					text: <Override />,
					responsePlan: 4,
					codePriority: 0,
					enabled: true,
				},
				{
					code: '03D01',
					text: (
						<p>
							<B>Arrest</B>
						</p>
					),
					responsePlan: 4,
					codePriority: 1,
					notBreathing: true,
					uncertainBreathing: true,
					enabled: true,
				},
				{
					code: '03D02',
					text: (
						<p>
							<B>Unconscious</B>
						</p>
					),
					responsePlan: 4,
					codePriority: 2,
					unconscious: true,
					enabled: true,
				},
				{
					code: '03D03',
					text: (
						<p>
							<B>Not</B> alert
						</p>
					),
					responsePlan: 4,
					codePriority: 3,
					enabled: true,
				},
				{
					code: '03D04',
					text: (
						<p>
							<B>Chest/Neck/Head</B> injury{' '}
							<QuestionContext textSize="sm">
								(with <B>difficulty</B> breathing)
							</QuestionContext>
						</p>
					),
					responsePlan: 4,
					codePriority: 4,
					enabled: true,
				},
				{
					code: '03D05',
					text: (
						<p>
							<Definition>DANGEROUS</Definition> body area
						</p>
					),
					responsePlan: 4,
					codePriority: 5,
					enabled: true,
				},
				{
					code: '03D06',
					text: (
						<p>
							<B>Large</B> animal
						</p>
					),
					responsePlan: 4,
					codePriority: 6,
					enabled: true,
				},
				{
					code: '03D07',
					text: (
						<p>
							<Definition>EXOTIC</Definition> animal
						</p>
					),
					responsePlan: 4,
					codePriority: 6,
					enabled: true,
				},
				{
					code: '03D08',
					text: (
						<p>
							<Definition>MAULING</Definition> or <B>multiple</B>{' '}
							animals
						</p>
					),
					responsePlan: 4,
					codePriority: 7,
					enabled: true,
				},
				{
					code: '03D09',
					text: (
						<p>
							<B>Attack</B> in progress
						</p>
					),
					responsePlan: 4,
					codePriority: 8,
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
					<B>Keep</B> safely away from the animal.
				</p>
			),
		},
		{
			text: (
				<p>
					If it&apos;s <B>safe</B> to do so, <B>lock up</B> or{' '}
					<B>isolate</B> the animal
				</p>
			),
		},
	],
	critPdis: [
		{
			text: (
				<p>
					<DispatcherText span>(Appropriate)</DispatcherText> Notify{' '}
					<B>Animal Control</B>.
				</p>
			),
		},
	],
	dlsLinks: [
		{
			text: <p className="text-red-500">Danger</p>,
			goto: 'X-9',
		},
		{
			text: <p>Arrest</p>,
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
					<B>Unconscious</B> and <B>Effective breathing</B>
				</p>
			),
			goto: 'X-3',
		},
		{
			text: (
				<p>
					<B>Severe limb injury</B> with{' '}
					<B>catastrophic hemorrhage</B> evident
				</p>
			),
			goto: 'T-1',
		},
		{
			text: (
				<p>
					<B>Control</B> Bleeding{' '}
					<span className="text-sm">(external)</span>
				</p>
			),
			goto: 'X-5',
		},
		{
			text: (
				<p>
					<B>Amputation</B>{' '}
					<span className="text-sm">
						(<B>no</B> significant bleeding)
					</span>
				</p>
			),
			goto: 'X-6',
		},
	],
}
