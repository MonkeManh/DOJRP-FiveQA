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

export const EMS_PROTOCOL_04: EmsProtocol = {
	protocol: 4,
	name: 'Assault / Sexual Assault / Stun Gun',
	shortName: 'Assault',
	defaultCode: '04B03',
	definitions: [],
	preSend: ['arrest', 'unconscious', 'multiple-patients'],
	subChiefComplaints: [
		{
			name: 'Assault',
			display: 'Assaulted.',
			answerDisplayShort: (
				<AnswerDisplay type="subChiefComplaint">
					Assaulted.
				</AnswerDisplay>
			),
			answerDisplayLong: (
				<AnswerDisplay type="subChiefComplaint">
					This is an assault incident.
				</AnswerDisplay>
			),
			pushSuffixes: ['A'],
			setSceneStatus: 'not secure',
			displayPriority: 2,
			selectionPriority: 1,
			enabled: true,
		},
		{
			name: 'Sexual assault',
			display: 'Sexually assaulted.',
			answerDisplayShort: (
				<AnswerDisplay type="subChiefComplaint">
					Sexually assaulted.
				</AnswerDisplay>
			),
			answerDisplayLong: (
				<AnswerDisplay type="subChiefComplaint">
					This is a sexual assault incident.
				</AnswerDisplay>
			),
			pushSuffixes: ['S'],
			setSceneStatus: 'not secure',
			displayPriority: 2,
			selectionPriority: 1,
			enabled: true,
		},
		{
			name: 'Stun gun',
			display: 'Stun gun.',
			answerDisplayShort: (
				<AnswerDisplay type="subChiefComplaint">
					Stun gun.
				</AnswerDisplay>
			),
			answerDisplayLong: (
				<AnswerDisplay type="subChiefComplaint">
					The patient was stunned with a stun gun.
				</AnswerDisplay>
			),
			pushSuffixes: ['T'],
			setSceneStatus: 'not secure',
			displayPriority: 2,
			selectionPriority: 2,
			enabled: true,
		},
	],
	questions: [
		{
			text: (
				<DispatcherText>
					<DispatchIndicator /> Type of incident?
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
			defaultTab: 'prob-sufx',
			answers: [
				{
					answer: 'Assault',
					display: 'Assaulted.',
					answerDisplayShort: (
						<AnswerDisplay type="subChiefComplaint">
							Assaulted.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay type="subChiefComplaint">
							This is an assault incident.
						</AnswerDisplay>
					),
					pushSuffixes: ['A'],
					setSceneStatus: 'not secure',
					displayPriority: 2,
					enabled: true,
				},
				{
					answer: 'Sexual assault',
					display: 'Sexually assaulted.',
					answerDisplayShort: (
						<AnswerDisplay type="subChiefComplaint">
							Sexually assaulted.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay type="subChiefComplaint">
							This is a sexual assault incident.
						</AnswerDisplay>
					),
					pushSuffixes: ['S'],
					setSceneStatus: 'not secure',
					displayPriority: 2,
					enabled: true,
				},
				{
					answer: 'Stun gun',
					display: 'Stun gun.',
					answerDisplayShort: (
						<AnswerDisplay type="subChiefComplaint">
							Stun gun.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay type="subChiefComplaint">
							The patient was stunned with a stun gun.
						</AnswerDisplay>
					),
					pushSuffixes: ['T'],
					setSceneStatus: 'not secure',
					displayPriority: 2,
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
					pushCodes: ['04A03'],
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
					Is the <B>assailant</B>{' '}
					<QuestionContext>(attacker)</QuestionContext>{' '}
					<B>still nearby</B>?
				</DangerText>
			),
			enabled: true,
			questionId: 'assailantNearby',
			answers: [
				{
					answer: 'No',
					display: 'Assailant not nearby.',
					answerDisplayShort: (
						<AnswerDisplay type="safety">
							Assailant not nearby.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay type="safety">
							The assailant is not nearby.
						</AnswerDisplay>
					),
					displayPriority: 2,
					continue: true,
					enabled: true,
				},
				{
					answer: 'Yes',
					display: 'Assailant still nearby.',
					answerDisplayShort: (
						<AnswerDisplay type="safety">
							Assailant still nearby.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay type="safety">
							The assailant is still nearby.
						</AnswerDisplay>
					),
					displayPriority: 2,
					continue: true,
					enabled: true,
				},
				{
					answer: 'Specific location:',
					display: 'Location of assailant: {input}',
					answerDisplayShort: (
						<AnswerDisplay type="safety">
							Location of assailant:{' '}
							<DispatcherText span>**input**</DispatcherText>
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay type="safety">
							The assailant is at a specific location:{' '}
							<DispatcherText span>**input**</DispatcherText>
						</AnswerDisplay>
					),
					displayPriority: 2,
					continue: true,
					input: true,
					enabled: true,
				},
				{
					answer: 'Unknown',
					display: 'Unk if assailant nearby.',
					answerDisplayShort: (
						<AnswerDisplay type="safety">
							Unk if assailant nearby.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay type="safety">
							It&apos;s unknown if the assailant is nearby.
						</AnswerDisplay>
					),
					displayPriority: 2,
					continue: true,
					enabled: true,
				},
				{
					answer: 'N/A - LEO incident',
					display: 'LEO incident.',
					answerDisplayShort: (
						<AnswerDisplay type="safety">
							LEO incident.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay type="safety">
							This is a law enforcement incident.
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
				<DangerText>
					Were <B>any weapons</B> involved?
				</DangerText>
			),
			enabled: true,
			questionId: 'weaponsInvolved',
			answers: [
				{
					answer: 'No',
					display: 'No wpns.',
					answerDisplayShort: (
						<AnswerDisplay type="safety">No weapons.</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay type="safety">
							No weapons were involved.
						</AnswerDisplay>
					),
					displayPriority: 2,
					continue: true,
					enabled: true,
				},
				{
					answer: 'Yes (not stun gun):',
					display: 'Wpns involved: {input}',
					answerDisplayShort: (
						<AnswerDisplay type="safety">
							Weapons involved:{' '}
							<DispatcherText span>**input**</DispatcherText>
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay type="safety">
							Weapons were involved:{' '}
							<DispatcherText span>**input**</DispatcherText>
						</AnswerDisplay>
					),
					displayPriority: 2,
					continue: true,
					input: true,
					enabled: true,
				},
				{
					answer: 'Stun gun',
					display: 'Stun gun involved.',
					answerDisplayShort: (
						<AnswerDisplay type="safety">
							Stun gun involved.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay type="safety">
							A stun gun was involved.
						</AnswerDisplay>
					),
					preRenderInstructs: ({ subChiefComplaint }) => {
						return { show: subChiefComplaint !== 'Stun gun' }
					},
					preRenderLogic: (
						<p>
							The current <B>sub chief complaint</B> is <B>not</B>{' '}
							<i>Stun gun</i>.
						</p>
					),
					preRenderDeps: ['subChiefComplaint'],
					pushSuffixes: ['T'],
					displayPriority: 2,
					continue: true,
					enabled: true,
				},
				{
					answer: 'Aerosol/Mace',
					display: 'Aerosol/Mace involved.',
					answerDisplayShort: (
						<AnswerDisplay type="safety">
							Aerosol/Mace involved.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay type="safety">
							Aerosol or mace was involved.
						</AnswerDisplay>
					),
					displayPriority: 2,
					continue: true,
					enabled: true,
				},
				{
					answer: 'Unknown',
					display: 'Unk if wpns.',
					answerDisplayShort: (
						<AnswerDisplay type="safety">
							Unk if weapons involved.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay type="safety">
							It&apos;s unknown if weapons were involved.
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
					pushCodes: ['04B02'],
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
					pushCodes: ['04B03'],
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
					pushCodes: ['04D03'],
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
					pushCodes: ['04B03'],
					displayPriority: 8,
					continue: true,
					enabled: true,
				},
			],
		},

		{
			text: (
				<p>
					Does **pronoun** have any <B>other injuries</B>?
				</p>
			),
			firstPersonText: (
				<p>
					Do you have any <B>other injuries</B>?
				</p>
			),
			enabled: true,
			questionId: 'otherInjuries',
			preRenderInstructs: ({ subChiefComplaint }) => {
				return { show: subChiefComplaint === 'Sexual Assault' }
			},
			preRenderLogic: (
				<p>
					The <B>sub chief complaint</B> is <i>Sexual Assault</i>.
				</p>
			),
			preRenderDeps: ['subChiefComplaint'],
			answers: [
				{
					answer: 'No',
					display: 'No other injuries.',
					answerDisplayShort: (
						<AnswerDisplay>No other injuries.</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay>
							**pronoun** has no other injuries.
						</AnswerDisplay>
					),
					displayPriority: 3,
					continue: true,
					enabled: true,
				},
				{
					answer: 'Yes',
					answerDisplayShort: (
						<AnswerDisplay>Other injuries.</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay>
							**pronoun** has other injuries.
						</AnswerDisplay>
					),
					displayPriority: 3,
					continue: true,
					enabled: true,
				},
				{
					answer: 'Unknown',
					display: 'Unk if other injuries.',
					answerDisplayShort: (
						<AnswerDisplay>Unk if other injuries.</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay>
							It&apos;s unknown if **pronoun** has other injuries.
						</AnswerDisplay>
					),
					pushCodes: ['04B03'],
					displayPriority: 3,
					continue: true,
					enabled: true,
				},
			],
		},

		{
			text: (
				<p>
					What <B>part</B> of the body was <B>injured</B>?
				</p>
			),
			enabled: true,
			questionId: 'injuredBodyPart',
			preRenderInstructs: ({ answers, subChiefComplaint }) => {
				const hasOtherInjs = answers.find(
					(a) => a.questionId === 'OtherInjuries'
				)?.answer
				return {
					show:
						hasOtherInjs === 'Yes' ||
						subChiefComplaint !== 'Sexual Assault',
				}
			},
			preRenderLogic: (
				<p>
					The patient has <B>other injuries</B> (from sexual assault),
					or has a <B>sub chief complaint</B> other than{' '}
					<i>Sexual Assault</i>.
				</p>
			),
			preRenderDeps: ['answers', 'subChiefComplaint'],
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
					displayPriority: 3,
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
					displayPriority: 3,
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
					displayPriority: 3,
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
					displayPriority: 3,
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
					displayPriority: 3,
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
					pushCodes: ['04B01'],
					displayPriority: 3,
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
					pushCodes: ['04B01'],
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
					pushCodes: ['04D04'],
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
					pushCodes: ['04D04'],
					displayPriority: 10,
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
				return {
					show:
						bodyAreaInj ===
						'POSSIBLY DANGEROUS body area (not Chest/Head/Neck)',
				}
			},
			preRenderLogic: (
				<p>
					The body area injured is a{' '}
					<Definition>POSSIBLY DANGEROUS</Definition> body area that
					is not the chest, head, or neck.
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
					pushCodes: ['04B01'],
					displayPriority: 4,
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
					pushCodes: ['04B01'],
					displayPriority: 4,
					continue: true,
					enabled: true,
				},
				{
					answer: 'Anus',
					display: 'POSSIBLY DANG body area: anus.',
					answerDisplayShort: (
						<AnswerDisplay type="prioritySx">
							POSSIBLY DANG body area: anus.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay type="prioritySx">
							The POSSIBLY DANGEROUS body area injured is the
							anus.
						</AnswerDisplay>
					),
					pushCodes: ['04B01'],
					displayPriority: 4,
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
					pushCodes: ['04B01'],
					displayPriority: 4,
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
					pushCodes: ['04B01'],
					displayPriority: 4,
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
					pushCodes: ['04B01'],
					displayPriority: 4,
					continue: true,
					enabled: true,
				},
				{
					answer: 'Groin',
					display: 'POSSIBLY DANG body area: groin.',
					answerDisplayShort: (
						<AnswerDisplay type="prioritySx">
							POSSIBLY DANGEROUS body area: groin.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay type="prioritySx">
							The POSSIBLY DANGEROUS body area injured is the
							groin.
						</AnswerDisplay>
					),
					pushCodes: ['04B01'],
					displayPriority: 4,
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
					pushCodes: ['04B01'],
					displayPriority: 4,
					continue: true,
					enabled: true,
				},
				{
					answer: 'Hip/Pelvis',
					display: 'POSSIBLY DANG body area: hip/pelvis.',
					answerDisplayShort: (
						<AnswerDisplay type="prioritySx">
							POSSIBLY DANGEROUS body area: hip/pelvis.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay type="prioritySx">
							The POSSIBLY DANGEROUS body area injured is the hip
							or pelvis.
						</AnswerDisplay>
					),
					pushCodes: ['04B01'],
					displayPriority: 4,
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
					pushCodes: ['04B01'],
					displayPriority: 4,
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
					pushCodes: ['04B01'],
					displayPriority: 4,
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
					displayPriority: 4,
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
					pushCodes: ['04A02'],
					displayPriority: 4,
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
					displayPriority: 4,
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
					pushCodes: ['04A02'],
					displayPriority: 4,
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
					displayPriority: 4,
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
					pushCodes: ['04A02'],
					displayPriority: 4,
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
					pushCodes: ['04A02'],
					displayPriority: 4,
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
					pushCodes: ['04A02'],
					displayPriority: 4,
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
					pushCodes: ['04A02'],
					displayPriority: 4,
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
					displayPriority: 4,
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
					pushCodes: ['04A02'],
					displayPriority: 4,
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
					pushCodes: ['04A02'],
					displayPriority: 4,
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
					pushCodes: ['04A02'],
					displayPriority: 4,
					continue: true,
					enabled: true,
				},
				{
					answer: 'Tailbone (coccyx)',
					display: 'NOT DANG body area: tailbone.',
					answerDisplayShort: (
						<AnswerDisplay type="prioritySx">
							NOT DANG body area: tailbone.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay type="prioritySx">
							The NOT DANGEROUS body area injured is the tailbone
							(coccyx).
						</AnswerDisplay>
					),
					pushCodes: ['04A02'],
					displayPriority: 4,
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
					pushCodes: ['04A02'],
					displayPriority: 4,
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
					pushCodes: ['04A02'],
					displayPriority: 4,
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
					pushCodes: ['04B03'],
					displayPriority: 4,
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
					is the <B>upper leg without deformity</B> or designated with
					a <B>*</B>.
				</p>
			),
			preRenderDeps: ['answers'],
			answers: [
				{
					answer: 'No',
					display: 'Not obviously bent out of shape.',
					answerDisplayShort: (
						<AnswerDisplay>
							Not obviously bent out of shape.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay>
							The limb is not obviously bent out of shape.
						</AnswerDisplay>
					),
					pushCodes: ['04A02'],
					displayPriority: 4,
					continue: true,
					enabled: true,
				},
				{
					answer: 'Yes',
					display: 'Obviously bent out of shape.',
					answerDisplayShort: (
						<AnswerDisplay type="prioritySx">
							Obviously bent out of shape.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay type="prioritySx">
							The limb is obviously bent out of shape.
						</AnswerDisplay>
					),
					pushCodes: ['04A01'],
					displayPriority: 4,
					continue: true,
					enabled: true,
				},
				{
					answer: 'Unknown',
					display: 'Unk if obviously bent out of shape.',
					answerDisplayShort: (
						<AnswerDisplay>
							Unk if obviously bent out of shape.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay>
							It&apos;s unknown if the limb is obviously bent out
							of shape.
						</AnswerDisplay>
					),
					pushCodes: ['04A01'],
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
					code: '04A01',
					text: (
						<p>
							<B>Marked</B> (*){' '}
							<Definition>NOT DANGEROUS</Definition> body area
							with <B>deformity</B>
						</p>
					),
					responsePlan: 1,
					codePriority: 2,
					suffixes: [
						{
							suffix: 'A',
							text: <p>Assault</p>,
							responsePlan: 1,
							codePriority: 1,
							enabled: true,
						},
						{
							suffix: 'S',
							text: <p>Sexual assault</p>,
							responsePlan: 1,
							codePriority: 1,
							enabled: true,
						},
						{
							suffix: 'T',
							text: <p>Stun gun</p>,
							responsePlan: 1,
							codePriority: 1,
							enabled: true,
						},
					],
					enabled: true,
				},
				{
					code: '04A02',
					text: (
						<p>
							<Definition>NOT DANGEROUS</Definition> body area
						</p>
					),
					responsePlan: 1,
					codePriority: 3,
					suffixes: [
						{
							suffix: 'A',
							text: <p>Assault</p>,
							responsePlan: 1,
							codePriority: 1,
							enabled: true,
						},
						{
							suffix: 'S',
							text: <p>Sexual assault</p>,
							responsePlan: 1,
							codePriority: 1,
							enabled: true,
						},
						{
							suffix: 'T',
							text: <p>Stun gun</p>,
							responsePlan: 1,
							codePriority: 1,
							enabled: true,
						},
					],
					enabled: true,
				},
				{
					code: '04A03',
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
					suffixes: [
						{
							suffix: 'A',
							text: <p>Assault</p>,
							responsePlan: 1,
							codePriority: 1,
							enabled: true,
						},
						{
							suffix: 'S',
							text: <p>Sexual assault</p>,
							responsePlan: 1,
							codePriority: 1,
							enabled: true,
						},
						{
							suffix: 'T',
							text: <p>Stun gun</p>,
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
					code: '04B00',
					text: <Override />,
					responsePlan: 2,
					codePriority: 0,
					suffixes: [
						{
							suffix: 'A',
							text: <p>Assault</p>,
							responsePlan: 2,
							codePriority: 1,
							enabled: true,
						},
						{
							suffix: 'S',
							text: <p>Sexual assault</p>,
							responsePlan: 2,
							codePriority: 1,
							enabled: true,
						},
						{
							suffix: 'T',
							text: <p>Stun gun</p>,
							responsePlan: 2,
							codePriority: 1,
							enabled: true,
						},
					],
					enabled: true,
				},
				{
					code: '04B01',
					text: (
						<p>
							<Definition>POSSIBLY DANGEROUS</Definition> body
							area
						</p>
					),
					responsePlan: 2,
					codePriority: 1,
					suffixes: [
						{
							suffix: 'A',
							text: <p>Assault</p>,
							responsePlan: 2,
							codePriority: 1,
							enabled: true,
						},
						{
							suffix: 'S',
							text: <p>Sexual assault</p>,
							responsePlan: 2,
							codePriority: 1,
							enabled: true,
						},
						{
							suffix: 'T',
							text: <p>Stun gun</p>,
							responsePlan: 2,
							codePriority: 1,
							enabled: true,
						},
					],
					enabled: true,
				},
				{
					code: '04B02',
					text: (
						<p>
							<Definition>SERIOUS</Definition> hemorrhage
						</p>
					),
					responsePlan: 2,
					codePriority: 2,
					suffixes: [
						{
							suffix: 'A',
							text: <p>Assault</p>,
							responsePlan: 2,
							codePriority: 1,
							enabled: true,
						},
						{
							suffix: 'S',
							text: <p>Sexual assault</p>,
							responsePlan: 2,
							codePriority: 1,
							enabled: true,
						},
						{
							suffix: 'T',
							text: <p>Stun gun</p>,
							responsePlan: 2,
							codePriority: 1,
							enabled: true,
						},
					],
					enabled: true,
				},
				{
					code: '04B03',
					text: (
						<p>
							<B>Unknown</B> status/<B>Other</B> codes{' '}
							<B>not applicable</B>
						</p>
					),
					responsePlan: 2,
					codePriority: 3,
					suffixes: [
						{
							suffix: 'A',
							text: <p>Assault</p>,
							responsePlan: 2,
							codePriority: 1,
							enabled: true,
						},
						{
							suffix: 'S',
							text: <p>Sexual assault</p>,
							responsePlan: 2,
							codePriority: 1,
							enabled: true,
						},
						{
							suffix: 'T',
							text: <p>Stun gun</p>,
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
			priority: 'D',
			codes: [
				{
					code: '04D00',
					text: <Override />,
					responsePlan: 4,
					codePriority: 0,
					suffixes: [
						{
							suffix: 'A',
							text: <p>Assault</p>,
							responsePlan: 4,
							codePriority: 1,
							enabled: true,
						},
						{
							suffix: 'S',
							text: <p>Sexual assault</p>,
							responsePlan: 4,
							codePriority: 1,
							enabled: true,
						},
						{
							suffix: 'T',
							text: <p>Stun gun</p>,
							responsePlan: 4,
							codePriority: 1,
							enabled: true,
						},
					],
					enabled: true,
				},
				{
					code: '04D01',
					text: (
						<p>
							<B>Arrest</B>
						</p>
					),
					responsePlan: 4,
					codePriority: 2,
					notBreathing: true,
					uncertainBreathing: true,
					suffixes: [
						{
							suffix: 'A',
							text: <p>Assault</p>,
							responsePlan: 4,
							codePriority: 1,
							enabled: true,
						},
						{
							suffix: 'S',
							text: <p>Sexual assault</p>,
							responsePlan: 4,
							codePriority: 1,
							enabled: true,
						},
						{
							suffix: 'T',
							text: <p>Stun gun</p>,
							responsePlan: 4,
							codePriority: 1,
							enabled: true,
						},
					],
					enabled: true,
				},
				{
					code: '04D02',
					text: (
						<p>
							<B>Unconscious</B>
						</p>
					),
					responsePlan: 4,
					codePriority: 3,
					unconscious: true,
					suffixes: [
						{
							suffix: 'A',
							text: <p>Assault</p>,
							responsePlan: 4,
							codePriority: 1,
							enabled: true,
						},
						{
							suffix: 'S',
							text: <p>Sexual assault</p>,
							responsePlan: 4,
							codePriority: 1,
							enabled: true,
						},
						{
							suffix: 'T',
							text: <p>Stun gun</p>,
							responsePlan: 4,
							codePriority: 1,
							enabled: true,
						},
					],
					enabled: true,
				},
				{
					code: '04D03',
					text: (
						<p>
							<B>Not</B> alert
						</p>
					),
					responsePlan: 4,
					codePriority: 4,
					suffixes: [
						{
							suffix: 'A',
							text: <p>Assault</p>,
							responsePlan: 4,
							codePriority: 1,
							enabled: true,
						},
						{
							suffix: 'S',
							text: <p>Sexual assault</p>,
							responsePlan: 4,
							codePriority: 1,
							enabled: true,
						},
						{
							suffix: 'T',
							text: <p>Stun gun</p>,
							responsePlan: 4,
							codePriority: 1,
							enabled: true,
						},
					],
					enabled: true,
				},
				{
					code: '04D04',
					text: (
						<p>
							<B>Chest/Neck/Head</B> injury{' '}
							<QuestionContext textSize="sm">
								(with <B>difficulty</B> breathing)
							</QuestionContext>
						</p>
					),
					responsePlan: 4,
					codePriority: 5,
					suffixes: [
						{
							suffix: 'A',
							text: <p>Assault</p>,
							responsePlan: 4,
							codePriority: 1,
							enabled: true,
						},
						{
							suffix: 'S',
							text: <p>Sexual assault</p>,
							responsePlan: 4,
							codePriority: 1,
							enabled: true,
						},
						{
							suffix: 'T',
							text: <p>Stun gun</p>,
							responsePlan: 4,
							codePriority: 1,
							enabled: true,
						},
					],
					enabled: true,
				},
				{
					code: '04D05',
					text: (
						<p>
							<B>Multiple</B> victims
						</p>
					),
					responsePlan: 4,
					codePriority: 1,
					multipleVictims: true,
					suffixes: [
						{
							suffix: 'A',
							text: <p>Assault</p>,
							responsePlan: 4,
							codePriority: 1,
							enabled: true,
						},
						{
							suffix: 'S',
							text: <p>Sexual assault</p>,
							responsePlan: 4,
							codePriority: 1,
							enabled: true,
						},
						{
							suffix: 'T',
							text: <p>Stun gun</p>,
							responsePlan: 4,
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
					<DispatcherText span>(Sexual assault)</DispatcherText>{' '}
					<B>Do not</B> let **pronoun3** change <B>clothes</B>,{' '}
					<B>bathe</B>, <B>shower</B>, or <B>go to the bathroom</B>.
				</p>
			),
			firstPersonText: (
				<p>
					<DispatcherText span>(Sexual assault)</DispatcherText>{' '}
					<B>Do not</B> change <B>clothes</B>, <B>bathe</B>,{' '}
					<B>shower</B>, or <B>go to the bathroom</B>.
				</p>
			),
		},
		{
			text: (
				<p>
					<DispatcherText span>(Aerosol/Mace)</DispatcherText> Gently{' '}
					<B>flush</B> with lots of water. <B>Continue</B> flushing
					until help arrives.
				</p>
			),
		},
	],
	critPdis: [
		{
			text: (
				<p>
					In volatile or criminal situations, refer to applicable{' '}
					<B>law enforcement protocol</B>.
				</p>
			),
		},
	],
	dlsLinks: [
		{
			text: (
				<DangerText>
					<B>Danger</B> or <B>Crime Scene</B>
				</DangerText>
			),
			goto: 'X-9',
		},
		{
			text: (
				<p>
					<B>Arrest</B>
				</p>
			),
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
					<B>Control</B> bleeding{' '}
					<span className="text-sm">(external)</span>
				</p>
			),
			goto: 'X-5',
		},
		{
			text: (
				<p>
					<B>Nosebleed</B> Control
				</p>
			),
			goto: 'X-5a',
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
		{
			text: (
				<p>
					<B>Avulsed Tooth</B>{' '}
					<span className="text-sm">
						(<B>no</B> significant bleeding)
					</span>
				</p>
			),
			goto: 'X-6a',
		},
	],
}
