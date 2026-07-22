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

export const EMS_PROTOCOL_06: EmsProtocol = {
	protocol: 6,
	name: 'Breathing Problems',
	shortName: 'Breathing Prob',
	defaultCode: '06C01',
	definitions: [],
	preSend: ['agonal', 'arrest'],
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
					pushCodes: ['06D01'],
					displayPriority: 9,
					continue: true,
					enabled: true,
				},
				{
					answer: 'Yes - tracheostomy problem',
					display: 'Responding nlly.',
					answerDisplayShort: (
						<AnswerDisplay>
							Responding nlly, tracheostomy problem.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay>
							**pronoun** is responding normally, but has a
							tracheostomy problem.
						</AnswerDisplay>
					),
					pushCodes: ['06C02'],
					displayPriority: 9,
					continue: true,
					enabled: true,
				},
				{
					answer: 'No - tracheostomy problem',
					display: 'Not responding nlly.',
					answerDisplayShort: (
						<AnswerDisplay type="prioritySx">
							Not responding nlly, tracheostomy problem.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay type="prioritySx">
							**pronoun** is not responding normally, and has a
							tracheostomy problem.
						</AnswerDisplay>
					),
					pushCodes: ['06D05'],
					displayPriority: 9,
					continue: true,
					enabled: true,
				},
				{
					answer: 'Uncertain',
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
					pushCodes: ['06D01'],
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
			questionId: 'difficultySpeaking',
			preRenderInstructs: ({ answers }) => {
				const alertAnswer = answers.find(
					(a) => a.questionId === 'respondingNormally'
				)?.answer
				return { show: alertAnswer === 'Yes' }
			},
			preRenderLogic: (
				<p>
					The patient is <B>alert</B>.
				</p>
			),
			preRenderDeps: ['answers'],
			answers: [
				{
					answer: 'No',
					display: 'Abnormal breathing.',
					answerDisplayShort: (
						<AnswerDisplay type="prioritySx">
							No difficulty speaking between breaths
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay type="prioritySx">
							**pronoun** has no difficulty speaking between
							breaths.
						</AnswerDisplay>
					),
					pushCodes: ['06C01'],
					displayPriority: 5,
					continue: true,
					enabled: true,
				},
				{
					answer: 'Yes',
					display: 'Diff speaking btwn breaths.',
					answerDisplayShort: (
						<AnswerDisplay type="prioritySx">
							Difficulty speaking between breaths.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay type="prioritySx">
							**pronoun** has difficulty speaking between breaths.
						</AnswerDisplay>
					),
					pushCodes: ['06D02'],
					displayPriority: 5,
					continue: true,
					enabled: true,
				},
				{
					answer: 'Unknown',
					display: 'Unk diff speaking btwn breaths.',
					answerDisplayShort: (
						<AnswerDisplay>
							Unknown difficulty speaking between breaths.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay>
							It&apos;s unknown if **pronoun** has difficulty
							speaking between breaths.
						</AnswerDisplay>
					),
					pushCodes: ['06D02'],
					displayPriority: 5,
					continue: true,
					enabled: true,
				},
				{
					answer: 'Tracheostomy',
					answerDisplayShort: (
						<AnswerDisplay>Tracheostomy.</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay>
							**pronoun** has a tracheostomy.
						</AnswerDisplay>
					),
					pushSuffixes: ['O'],
					displayPriority: 5,
					continue: true,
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
							**pronoun** is non-verbal (usual condition).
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
					Does **pronoun** appear to be <B>struggling to breathe</B>?
				</p>
			),
			enabled: true,
			questionId: 'strugglingToBreathe',
			preRenderInstructs: ({ answers }) => {
				const diffSpeakingAnswer = answers.find(
					(a) => a.questionId === 'difficultySpeaking'
				)?.answer
				return {
					show: diffSpeakingAnswer === 'Non-verbal (usual condition)',
				}
			},
			preRenderLogic: (
				<p>
					The patient is <B>non-verbal</B> (usual condition).
				</p>
			),
			preRenderDeps: ['answers'],
			answers: [
				{
					answer: 'No',
					display: 'Abnormal breathing.',
					answerDisplayShort: (
						<AnswerDisplay>
							Not struggling to breathe.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay>
							**pronoun** is not struggling to breathe.
						</AnswerDisplay>
					),
					pushCodes: ['06C01'],
					displayPriority: 5,
					continue: true,
					enabled: true,
				},
				{
					answer: 'Yes',
					display: 'Struggling to breathe.',
					answerDisplayShort: (
						<AnswerDisplay type="prioritySx">
							Struggling to breathe.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay type="prioritySx">
							**pronoun** is struggling to breathe.
						</AnswerDisplay>
					),
					pushCodes: ['06D02'],
					displayPriority: 5,
					continue: true,
					enabled: true,
				},
				{
					answer: 'Unknown',
					display: 'Unk if struggling to breathe.',
					answerDisplayShort: (
						<AnswerDisplay>
							Unknown if struggling to breathe.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay>
							It&apos;s unknown if **pronoun** is struggling to
							breathe.
						</AnswerDisplay>
					),
					pushCodes: ['06D02'],
					displayPriority: 5,
					continue: true,
					enabled: true,
				},
			],
		},

		{
			text: (
				<p>
					Is **pronoun** in <B>obvious distress</B>?
				</p>
			),
			firstPersonText: (
				<DispatcherText>
					<DispatchIndicator /> Is the caller in obvious distress?
				</DispatcherText>
			),
			enabled: true,
			questionId: 'obviousDistress',
			preRenderInstructs: ({ answers }) => {
				const alertAnswer = answers.find(
					(a) => a.questionId === 'respondingNormally'
				)?.answer
				const diffSpeakingAnswer = answers.find(
					(a) => a.questionId === 'difficultySpeaking'
				)?.answer
				return {
					show:
						alertAnswer === 'Yes - tracheostomy problem' ||
						diffSpeakingAnswer === 'Tracheostomy',
				}
			},
			preRenderLogic: (
				<p>
					The patient is <B>alert</B> and has a{' '}
					<B>tracheostomy problem</B>.
				</p>
			),
			preRenderDeps: ['answers'],
			answers: [
				{
					answer: 'No',
					display: 'No obvious distress.',
					answerDisplayShort: (
						<AnswerDisplay>No obvious distress.</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay>
							**pronoun** is not in obvious distress.
						</AnswerDisplay>
					),
					pushCodes: ['06C02'],
					displayPriority: 5,
					continue: true,
					enabled: true,
				},
				{
					answer: 'Yes',
					display: 'Obvious distress.',
					answerDisplayShort: (
						<AnswerDisplay type="prioritySx">
							Obvious distress.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay type="prioritySx">
							**pronoun** is in obvious distress.
						</AnswerDisplay>
					),
					pushCodes: ['06D05'],
					displayPriority: 5,
					continue: true,
					enabled: true,
				},
				{
					answer: 'Uncertain',
					display: 'Unk if obvious distress.',
					answerDisplayShort: (
						<AnswerDisplay>
							Unknown if obvious distress.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay>
							It&apos;s unknown if **pronoun** is in obvious
							distress.
						</AnswerDisplay>
					),
					pushCodes: ['06D05'],
					displayPriority: 5,
					continue: true,
					enabled: true,
				},
			],
		},

		{
			text: (
				<p>
					Is **pronoun** <B>changing color</B>?
				</p>
			),
			enabled: true,
			questionId: 'changingColor',
			preRenderInstructs: ({ patient, answers }) => {
				const { callerType } = patient
				const obvDistressAnswer = answers.find(
					(a) => a.questionId === 'obviousDistress'
				)?.answer
				return {
					show:
						callerType !== 'first' &&
						callerType !== 'first-alone' &&
						obvDistressAnswer === 'No',
				}
			},
			preRenderLogic: (
				<p>
					The patient is <B>not</B> the caller <B>and</B> is{' '}
					<B>not</B> in obvious distress.
				</p>
			),
			preRenderDeps: ['patient.callerType', 'answers'],
			answers: [
				{
					answer: 'No',
					display: 'Not changing color.',
					answerDisplayShort: (
						<AnswerDisplay>Not changing color.</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay>
							**pronoun** is not changing color.
						</AnswerDisplay>
					),
					displayPriority: 7,
					continue: true,
					enabled: true,
				},
				{
					answer: 'Yes',
					display: 'Changing color.',
					answerDisplayShort: (
						<AnswerDisplay>Changing color.</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay>
							**pronoun** is changing color.
						</AnswerDisplay>
					),
					displayPriority: 7,
					continue: true,
					enabled: true,
				},
				{
					answer: 'Uncertain',
					display: 'Unk if changing color.',
					answerDisplayShort: (
						<AnswerDisplay>
							Unknown if changing color.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay>
							It&apos;s unknown if **pronoun** is changing color.
						</AnswerDisplay>
					),
					displayPriority: 7,
					continue: true,
				},
			],
		},

		{
			text: (
				<p>
					<B>Describe</B> the color change.
				</p>
			),
			enabled: true,
			questionId: 'describeColorChange',
			preRenderInstructs: ({ answers }) => {
				const changingColorAnswer = answers.find(
					(a) => a.questionId === 'changingColor'
				)?.answer
				return { show: changingColorAnswer === 'Yes' }
			},
			preRenderLogic: (
				<p>
					The patient is <B>changing color</B>.
				</p>
			),
			preRenderDeps: ['answers'],
			elevateDefinition: 'changingColor',
			defaultTab: 'adnl-info',
			answers: [
				{
					answer: 'Ashen',
					display: 'Ashen color change.',
					answerDisplayShort: (
						<AnswerDisplay type="prioritySx">
							Ashen color change.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay type="prioritySx">
							**pronoun** has an ashen color change.
						</AnswerDisplay>
					),
					pushCodes: ['06D03'],
					displayPriority: 8,
					continue: true,
					enabled: true,
				},
				{
					answer: 'Blue',
					display: 'Blue color change.',
					answerDisplayShort: (
						<AnswerDisplay type="prioritySx">
							Blue color change.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay type="prioritySx">
							**pronoun** has a blue color change.
						</AnswerDisplay>
					),
					pushCodes: ['06D03'],
					displayPriority: 8,
					continue: true,
					enabled: true,
				},
				{
					answer: 'Cyanotic',
					display: 'Cyanotic color change.',
					answerDisplayShort: (
						<AnswerDisplay type="prioritySx">
							Cyanotic color change.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay type="prioritySx">
							**pronoun** has a cyanotic color change.
						</AnswerDisplay>
					),
					pushCodes: ['06D03'],
					displayPriority: 8,
					continue: true,
					enabled: true,
				},
				{
					answer: 'Gray',
					display: 'Gray color change.',
					answerDisplayShort: (
						<AnswerDisplay type="prioritySx">
							Gray color change.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay type="prioritySx">
							**pronoun** has a gray color change.
						</AnswerDisplay>
					),
					pushCodes: ['06D03'],
					displayPriority: 8,
					continue: true,
					enabled: true,
				},
				{
					answer: 'Mottled',
					display: 'Mottled color change.',
					answerDisplayShort: (
						<AnswerDisplay type="prioritySx">
							Mottled color change.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay type="prioritySx">
							**pronoun** has a mottled color change.
						</AnswerDisplay>
					),
					pushCodes: ['06D03'],
					displayPriority: 8,
					continue: true,
					enabled: true,
				},
				{
					answer: 'Purple',
					display: 'Purple color change.',
					answerDisplayShort: (
						<AnswerDisplay type="prioritySx">
							Purple color change.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay type="prioritySx">
							**pronoun** has a purple color change.
						</AnswerDisplay>
					),
					pushCodes: ['06D03'],
					displayPriority: 8,
					continue: true,
					enabled: true,
				},
				{
					answer: 'Pale',
					display: 'Pale color change.',
					answerDisplayShort: (
						<AnswerDisplay>Pale color change.</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay>
							**pronoun** has a pale color change.
						</AnswerDisplay>
					),
					displayPriority: 8,
					continue: true,
					enabled: true,
				},
				{
					answer: 'Pink',
					display: 'Pink color change.',
					answerDisplayShort: (
						<AnswerDisplay>Pink color change.</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay>
							**pronoun** has a pink color change.
						</AnswerDisplay>
					),
					displayPriority: 8,
					continue: true,
					enabled: true,
				},
				{
					answer: 'Red',
					display: 'Red color change.',
					answerDisplayShort: (
						<AnswerDisplay>Red color change.</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay>
							**pronoun** has a red color change.
						</AnswerDisplay>
					),
					displayPriority: 8,
					continue: true,
					enabled: true,
				},
				{
					answer: 'Other:',
					display: 'Other color change: {input}',
					answerDisplayShort: (
						<AnswerDisplay>
							Other color change:{' '}
							<DispatcherText span>**input**</DispatcherText>
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay>
							**pronoun** has an other color change:{' '}
							<DispatcherText span>**input**</DispatcherText>
						</AnswerDisplay>
					),
					pushCodes: ['06D03'],
					displayPriority: 8,
					continue: true,
					input: true,
					enabled: true,
				},
				{
					answer: 'Unknown',
					display: 'Unk color change.',
					answerDisplayShort: (
						<AnswerDisplay>Unknown color change.</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay>
							It&apos;s unknown what color change **pronoun** has.
						</AnswerDisplay>
					),
					pushCodes: ['06D03'],
					displayPriority: 8,
					continue: true,
					enabled: true,
				},
			],
		},

		{
			text: (
				<p>
					Is **pronoun** <B>clammy</B> or having <B>cold sweats</B>?
				</p>
			),
			firstPersonText: (
				<p>
					Are you <B>clammy</B> or having <B>cold sweats</B>?
				</p>
			),
			enabled: true,
			questionId: 'clammyOrColdSweats',
			preRenderInstructs: ({ selectableCodes }) => {
				return {
					show:
						!selectableCodes.includes('06D01') &&
						!selectableCodes.includes('06E01'),
				}
			},
			preRenderLogic: (
				<p>
					The available determinant codes <B>does not include</B>{' '}
					<B>
						<span className="text-delta">06-D-01</span>
					</B>{' '}
					or{' '}
					<B>
						<span className="text-echo">06-E-01</span>
					</B>
				</p>
			),
			preRenderDeps: ['selectableCodes'],
			answers: [
				{
					answer: 'No',
					display: 'Not clammy or cold sweats.',
					answerDisplayShort: (
						<AnswerDisplay>
							Not clammy or cold sweats.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay>
							**pronoun** is not clammy and does not have cold
							sweats.
						</AnswerDisplay>
					),
					displayPriority: 2,
					continue: true,
					enabled: true,
				},
				{
					answer: 'Yes',
					display: 'Clammy or cold sweats.',
					answerDisplayShort: (
						<AnswerDisplay type="prioritySx">
							Clammy or cold sweats.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay type="prioritySx">
							**pronoun** is clammy or has cold sweats.
						</AnswerDisplay>
					),
					pushCodes: ['06D04'],
					displayPriority: 2,
					continue: true,
					enabled: true,
				},
				{
					answer: 'Unknown',
					display: 'Unk if clammy or cold sweats.',
					answerDisplayShort: (
						<AnswerDisplay>
							Unknown if clammy or cold sweats.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay>
							It&apos;s unknown if **pronoun** is clammy or has
							cold sweats.
						</AnswerDisplay>
					),
					pushCodes: ['06D04'],
					displayPriority: 2,
					continue: true,
					enabled: true,
				},
			],
		},

		{
			text: (
				<p>
					Does **pronoun** have <B>asthma</B> or{' '}
					<B>other lung problems</B>?
				</p>
			),
			firstPersonText: (
				<p>
					Do you have <B>asthma</B> or <B>other lung problems</B>?
				</p>
			),
			enabled: true,
			questionId: 'asthmaOrLungProblems',
			preRenderInstructs: ({ selectableCodes }) => {
				return {
					show:
						!selectableCodes.includes('06D05') &&
						!selectableCodes.includes('06C02'),
				}
			},
			preRenderLogic: (
				<p>
					The available determinant codes <B>does not include</B>{' '}
					<B>
						<span className="text-delta">06-D-05</span>
					</B>{' '}
					or{' '}
					<B>
						<span className="text-charlie">06-C-02</span>
					</B>
				</p>
			),
			preRenderDeps: ['selectableCodes'],
			defaultTab: 'prob-sufx',
			answers: [
				{
					answer: 'No',
					display: 'No asthma/lung problems.',
					answerDisplayShort: (
						<AnswerDisplay>No asthma/lung problems.</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay>
							**pronoun** does not have asthma or other lung
							problems.
						</AnswerDisplay>
					),
					displayPriority: 3,
					continue: true,
					enabled: true,
				},
				{
					answer: 'Asthma',
					display: 'Has asthma.',
					answerDisplayShort: (
						<AnswerDisplay>Has asthma.</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay>**pronoun** has asthma.</AnswerDisplay>
					),
					pushSuffixes: ['A'],
					displayPriority: 3,
					continue: true,
					enabled: true,
				},
				{
					answer: 'COPD (Emphysema/Chronic bronchitis)',
					display: 'Has COPD (emphysema/chronic bronchitis).',
					answerDisplayShort: (
						<AnswerDisplay>
							Has COPD (emphysema/chronic bronchitis).
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay>
							**pronoun** has COPD (emphysema/chronic bronchitis).
						</AnswerDisplay>
					),
					pushSuffixes: ['E'],
					displayPriority: 3,
					continue: true,
					enabled: true,
				},
				{
					answer: 'Other lung problems:',
					display: 'Has other lung problems: {input}',
					answerDisplayShort: (
						<AnswerDisplay>
							Has other lung problems:{' '}
							<DispatcherText span>**input**</DispatcherText>.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay>
							**pronoun** has other lung problems:{' '}
							<DispatcherText span>**input**</DispatcherText>.
						</AnswerDisplay>
					),
					pushSuffixes: ['O'],
					displayPriority: 3,
					continue: true,
					input: true,
					enabled: true,
				},
			],
		},

		{
			text: (
				<p>
					Does **pronoun** have a <B>prescribed inhaler</B> or{' '}
					<B>nebulizer</B>?
				</p>
			),
			firstPersonText: (
				<p>
					Do you have a <B>prescribed inhaler</B> or <B>nebulizer</B>?
				</p>
			),
			enabled: true,
			questionId: 'inhalerOrNebulizer',
			preRenderInstructs: ({ selectableSuffixes }) => {
				return { show: selectableSuffixes.length > 0 }
			},
			preRenderLogic: (
				<p>
					There is <B>at least one</B> selectable suffix.
				</p>
			),
			preRenderDeps: ['selectableSuffixes'],
			answers: [
				{
					answer: 'Yes - available now',
					display: 'Has inhaler/nebulizer available now.',
					answerDisplayShort: (
						<AnswerDisplay>
							Has inhaler/nebulizer available now.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay>
							**pronoun** has a prescribed inhaler or nebulizer
							available now.
						</AnswerDisplay>
					),
					displayPriority: 3,
					continue: true,
					enabled: true,
				},
				{
					answer: 'Yes - but not readily available now',
					display: 'Has inhaler/nebulizer but not available.',
					answerDisplayShort: (
						<AnswerDisplay>
							Has inhaler/nebulizer but not available.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay>
							**pronoun** has a prescribed inhaler or nebulizer,
							but it&apos;s not readily available now.
						</AnswerDisplay>
					),
					displayPriority: 3,
					continue: true,
					enabled: true,
				},
				{
					answer: 'No',
					display: 'No inhaler/nebulizer.',
					answerDisplayShort: (
						<AnswerDisplay>No inhaler/nebulizer.</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay>
							**pronoun** does not have a prescribed inhaler or
							nebulizer.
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
					Has **pronoun** <B>used</B> it yet?
				</p>
			),
			firstPersonText: (
				<p>
					Have you <B>used</B> it yet?
				</p>
			),
			enabled: true,
			questionId: 'usedInhalerOrNebulizer',
			preRenderInstructs: ({ answers }) => {
				const hasInhaler = answers.find(
					(a) => a.questionId === 'inhalerOrNebulizer'
				)?.answer
				return {
					show:
						hasInhaler === 'Yes - available now' ||
						hasInhaler === 'Yes - but not readily available now',
				}
			},
			preRenderLogic: (
				<p>
					The patient has a <B>prescribed inhaler or nebulizer</B>.
				</p>
			),
			preRenderDeps: ['answers'],
			answers: [
				{
					answer: 'Yes',
					display: 'Used inhaler/nebulizer.',
					answerDisplayShort: (
						<AnswerDisplay>Used inhaler/nebulizer.</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay>
							**pronoun** has used their prescribed inhaler or
							nebulizer.
						</AnswerDisplay>
					),
					displayPriority: 3,
					continue: true,
					enabled: true,
				},
				{
					answer: 'No',
					display: 'Has not used inhaler/nebulizer.',
					answerDisplayShort: (
						<AnswerDisplay>
							Has not used inhaler/nebulizer.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay>
							**pronoun** has not used their prescribed inhaler or
							nebulizer.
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
					<DispatcherText span>
						(Tracheostomy blockage)
					</DispatcherText>{' '}
					Does **pronoun** have any <B>special equipment</B> or{' '}
					<B>instructions</B> to treat this?
				</p>
			),
			firstPersonText: (
				<p>
					<DispatcherText span>
						(Tracheostomy blockage)
					</DispatcherText>{' '}
					Do you have any <B>special equipment</B> or{' '}
					<B>instructions</B> to treat this?
				</p>
			),
			enabled: true,
			questionId: 'tracheostomySpecialEquipment',
			preRenderInstructs: ({ answers }) => {
				const alert = answers.find(
					(a) => a.questionId === 'respondingNormally'
				)?.answer
				const diffSpeaking = answers.find(
					(a) => a.questionId === 'difficultySpeaking'
				)?.answer
				return {
					show:
						alert === 'No - tracheostomy problem' ||
						alert === 'Yes - tracheostomy problem' ||
						diffSpeaking === 'Tracheostomy',
				}
			},
			preRenderLogic: (
				<p>
					The patient has a <B>tracheostomy</B>.
				</p>
			),
			preRenderDeps: ['answers'],
			answers: [
				{
					answer: 'No',
					display: 'No special equipment/instructions.',
					answerDisplayShort: (
						<AnswerDisplay>
							No special equipment/instructions.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay>
							**pronoun** does not have any special equipment or
							instructions to treat their tracheostomy problem.
						</AnswerDisplay>
					),
					displayPriority: 4,
					continue: true,
					enabled: true,
				},
				{
					answer: 'Yes - instructions:',
					display: 'Has special instructions: {input}',
					answerDisplayShort: (
						<AnswerDisplay>
							Has special instructions:{' '}
							<DispatcherText span>**input**</DispatcherText>.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay>
							**pronoun** has special instructions to treat their
							tracheostomy problem:{' '}
							<DispatcherText span>**input**</DispatcherText>.
						</AnswerDisplay>
					),
					displayPriority: 4,
					continue: true,
					input: true,
					enabled: true,
				},
				{
					answer: 'Yes - equipment:',
					display: 'Has special equipment: {input}',
					answerDisplayShort: (
						<AnswerDisplay>
							Has special equipment:{' '}
							<DispatcherText span>**input**</DispatcherText>.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay>
							**pronoun** has special equipment to treat their
							tracheostomy problem:{' '}
							<DispatcherText span>**input**</DispatcherText>.
						</AnswerDisplay>
					),
					displayPriority: 4,
					continue: true,
					input: true,
					enabled: true,
				},
				{
					answer: 'Yes - both:',
					display: 'Has special equipment and instructions: {input}',
					answerDisplayShort: (
						<AnswerDisplay>
							Has special equipment and instructions:{' '}
							<DispatcherText span>**input**</DispatcherText>.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay>
							**pronoun** has special equipment and instructions
							to treat their tracheostomy problem:{' '}
							<DispatcherText span>**input**</DispatcherText>.
						</AnswerDisplay>
					),
					displayPriority: 4,
					continue: true,
					input: true,
					enabled: true,
				},
				{
					answer: 'Unknown',
					display: 'Unk if has special equipment/instructions.',
					answerDisplayShort: (
						<AnswerDisplay>
							Unknown if has special equipment/instructions.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay>
							It&apos;s unknown if **pronoun** has any special
							equipment or instructions to treat their
							tracheostomy problem.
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
					Have they been <B>used</B>?
				</p>
			),
			enabled: true,
			questionId: 'tracheostomySpecialEquipmentUsed',
			preRenderInstructs: ({ answers }) => {
				const specialEqptAnswer = answers.find(
					(a) => a.questionId === 'tracheostomySpecialEquipment'
				)?.answer
				if (!specialEqptAnswer) return { show: false }
				return { show: specialEqptAnswer?.startsWith('Yes') }
			},
			preRenderLogic: (
				<p>The patient has special equipment or instructions.</p>
			),
			preRenderDeps: ['answers'],
			answers: [
				{
					answer: 'Yes',
					display: 'Used special equipment/instructions.',
					answerDisplayShort: (
						<AnswerDisplay>
							Used special equipment/instructions.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay>
							**pronoun** has used the special equipment or
							instructions to treat their tracheostomy problem.
						</AnswerDisplay>
					),
					displayPriority: 4,
					continue: true,
					enabled: true,
				},
				{
					answer: 'No',
					display: 'Has not used special equipment/instructions.',
					answerDisplayShort: (
						<AnswerDisplay>
							Has not used special equipment/instructions.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay>
							**pronoun** has not used the special equipment or
							instructions to treat their tracheostomy problem.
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
					<DispatchIndicator /> Enter your level of coronavirus
					illness concern:
				</DispatcherText>
			),
			enabled: true,
			questionId: 'coronavirusConcern',
			preRenderInstructs: ({ selectableCodes }) => {
				return { show: !selectableCodes.includes('06E01') }
			},
			preRenderLogic: (
				<p>
					The available determinant codes <B>does not include</B>{' '}
					<B>
						<span className="text-echo">06-E-01</span>
					</B>
				</p>
			),
			preRenderDeps: ['selectableCodes'],
			answers: [
				{
					answer: 'No evidence of coronavirus illness',
					answerDisplayShort: (
						<AnswerDisplay>
							No evidence of coronavirus illness.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay>
							There is no evidence of coronavirus illness.
						</AnswerDisplay>
					),
					displayPriority: 10,
					continue: true,
					enabled: true,
				},
				{
					answer: 'Coronavirus signs/symptoms clearly present',
					answerDisplayShort: (
						<AnswerDisplay>
							Coronavirus signs/symptoms clearly present.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay>
							Coronavirus signs and symptoms are clearly present.
						</AnswerDisplay>
					),
					displayPriority: 10,
					continue: true,
					enabled: true,
				},
				{
					answer: 'Tested COVID-positive in the last 14 days',
					answerDisplayShort: (
						<AnswerDisplay>
							Tested COVID-positive in the last 14 days.
						</AnswerDisplay>
					),
					answerDisplayLong: (
						<AnswerDisplay>
							**pronoun** tested COVID-positive in the last 14
							days.
						</AnswerDisplay>
					),
					displayPriority: 10,
					continue: true,
					enabled: true,
				},
				{
					answer: 'Launch EIDS Tool',
					answerDisplayShort: <AnswerDisplay>N/A</AnswerDisplay>,
					answerDisplayLong: <AnswerDisplay>N/A</AnswerDisplay>,
					displayPriority: 10,
					launchTool: 'EIDS',
					continue: true,
					enabled: true,
				},
			],
		},
	],
	detCodes: [
		{
			priority: 'C',
			codes: [
				{
					code: '06C01',
					text: (
						<p>
							<B>Abnormal</B> breathing
						</p>
					),
					responsePlan: 3,
					codePriority: 2,
					suffixes: [
						{
							suffix: 'A',
							text: <p>Asthma</p>,
							responsePlan: 3,
							codePriority: 1,
							enabled: true,
						},
						{
							suffix: 'E',
							text: (
								<p>
									<Definition>COPD</Definition>{' '}
									<QuestionContext textSize="sm">
										(Emphysema/Chronic bronchitis)
									</QuestionContext>
								</p>
							),
							responsePlan: 3,
							codePriority: 1,
							enabled: true,
						},
						{
							suffix: 'O',
							text: <p>Other lung problems</p>,
							responsePlan: 3,
							codePriority: 1,
							enabled: true,
						},
					],
					enabled: true,
				},
				{
					code: '06C02',
					text: (
						<p>
							<B>Tracheostomy</B>{' '}
							<QuestionContext textSize="sm">
								(<B>no</B> obvious distress)
							</QuestionContext>
						</p>
					),
					responsePlan: 3,
					codePriority: 1,
					suffixes: [
						{
							suffix: 'A',
							text: <p>Asthma</p>,
							responsePlan: 3,
							codePriority: 1,
							enabled: true,
						},
						{
							suffix: 'E',
							text: (
								<p>
									<Definition>COPD</Definition>{' '}
									<QuestionContext textSize="sm">
										(Emphysema/Chronic bronchitis)
									</QuestionContext>
								</p>
							),
							responsePlan: 3,
							codePriority: 1,
							enabled: true,
						},
						{
							suffix: 'O',
							text: <p>Other lung problems</p>,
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
					code: '06D00',
					text: <Override />,
					responsePlan: 4,
					codePriority: 0,
					suffixes: [
						{
							suffix: 'A',
							text: <p>Asthma</p>,
							responsePlan: 4,
							codePriority: 1,
							enabled: true,
						},
						{
							suffix: 'E',
							text: (
								<p>
									<Definition>COPD</Definition>{' '}
									<QuestionContext textSize="sm">
										(Emphysema/Chronic bronchitis)
									</QuestionContext>
								</p>
							),
							responsePlan: 4,
							codePriority: 1,
							enabled: true,
						},
						{
							suffix: 'O',
							text: <p>Other lung problems</p>,
							responsePlan: 4,
							codePriority: 1,
							enabled: true,
						},
					],
					enabled: true,
				},
				{
					code: '06D01',
					text: (
						<p>
							<B>Not</B> alert
						</p>
					),
					responsePlan: 4,
					codePriority: 1,
					suffixes: [
						{
							suffix: 'A',
							text: <p>Asthma</p>,
							responsePlan: 4,
							codePriority: 1,
							enabled: true,
						},
						{
							suffix: 'E',
							text: (
								<p>
									<Definition>COPD</Definition>{' '}
									<QuestionContext textSize="sm">
										(Emphysema/Chronic bronchitis)
									</QuestionContext>
								</p>
							),
							responsePlan: 4,
							codePriority: 1,
							enabled: true,
						},
						{
							suffix: 'O',
							text: <p>Other lung problems</p>,
							responsePlan: 4,
							codePriority: 1,
							enabled: true,
						},
					],
					enabled: true,
				},
				{
					code: '06D02',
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
							suffix: 'A',
							text: <p>Asthma</p>,
							responsePlan: 4,
							codePriority: 1,
							enabled: true,
						},
						{
							suffix: 'E',
							text: (
								<p>
									<Definition>COPD</Definition>{' '}
									<QuestionContext textSize="sm">
										(Emphysema/Chronic bronchitis)
									</QuestionContext>
								</p>
							),
							responsePlan: 4,
							codePriority: 1,
							enabled: true,
						},
						{
							suffix: 'O',
							text: <p>Other lung problems</p>,
							responsePlan: 4,
							codePriority: 1,
							enabled: true,
						},
					],
					enabled: true,
				},
				{
					code: '06D03',
					text: (
						<p>
							<Definition>CHANGING COLOR</Definition>
						</p>
					),
					responsePlan: 4,
					codePriority: 3,
					suffixes: [
						{
							suffix: 'A',
							text: <p>Asthma</p>,
							responsePlan: 4,
							codePriority: 1,
							enabled: true,
						},
						{
							suffix: 'E',
							text: (
								<p>
									<Definition>COPD</Definition>{' '}
									<QuestionContext textSize="sm">
										(Emphysema/Chronic bronchitis)
									</QuestionContext>
								</p>
							),
							responsePlan: 4,
							codePriority: 1,
							enabled: true,
						},
						{
							suffix: 'O',
							text: <p>Other lung problems</p>,
							responsePlan: 4,
							codePriority: 1,
							enabled: true,
						},
					],
					enabled: true,
				},
				{
					code: '06D04',
					text: (
						<p>
							<B>Clammy</B> or <B>cold sweats</B>
						</p>
					),
					responsePlan: 4,
					codePriority: 3,
					suffixes: [
						{
							suffix: 'A',
							text: <p>Asthma</p>,
							responsePlan: 4,
							codePriority: 1,
							enabled: true,
						},
						{
							suffix: 'E',
							text: (
								<p>
									<Definition>COPD</Definition>{' '}
									<QuestionContext textSize="sm">
										(Emphysema/Chronic bronchitis)
									</QuestionContext>
								</p>
							),
							responsePlan: 4,
							codePriority: 1,
							enabled: true,
						},
						{
							suffix: 'O',
							text: <p>Other lung problems</p>,
							responsePlan: 4,
							codePriority: 1,
							enabled: true,
						},
					],
					enabled: true,
				},
				{
					code: '06D05',
					text: (
						<p>
							<B>Tracheostomy</B>{' '}
							<QuestionContext textSize="sm">
								(<B>obvious</B> distress)
							</QuestionContext>
						</p>
					),
					responsePlan: 4,
					codePriority: 2,
					suffixes: [
						{
							suffix: 'A',
							text: <p>Asthma</p>,
							responsePlan: 4,
							codePriority: 1,
							enabled: true,
						},
						{
							suffix: 'E',
							text: (
								<p>
									<Definition>COPD</Definition>{' '}
									<QuestionContext textSize="sm">
										(Emphysema/Chronic bronchitis)
									</QuestionContext>
								</p>
							),
							responsePlan: 4,
							codePriority: 1,
							enabled: true,
						},
						{
							suffix: 'O',
							text: <p>Other lung problems</p>,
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
					code: '06E00',
					text: <Override />,
					responsePlan: 5,
					codePriority: 0,
					suffixes: [
						{
							suffix: 'A',
							text: <p>Asthma</p>,
							responsePlan: 5,
							codePriority: 1,
							enabled: true,
						},
						{
							suffix: 'E',
							text: (
								<p>
									<Definition>COPD</Definition>{' '}
									<QuestionContext textSize="sm">
										(Emphysema/Chronic bronchitis)
									</QuestionContext>
								</p>
							),
							responsePlan: 5,
							codePriority: 1,
							enabled: true,
						},
						{
							suffix: 'O',
							text: <p>Other lung problems</p>,
							responsePlan: 5,
							codePriority: 1,
							enabled: true,
						},
					],
					enabled: true,
				},
				{
					code: '06E01',
					text: (
						<p>
							<Definition>INEFFECTIVE BREATHING</Definition>
						</p>
					),
					notBreathing: true,
					agonalBreathing: true,
					responsePlan: 5,
					codePriority: 1,
					suffixes: [
						{
							suffix: 'A',
							text: <p>Asthma</p>,
							responsePlan: 5,
							codePriority: 1,
							enabled: true,
						},
						{
							suffix: 'E',
							text: (
								<p>
									<Definition>COPD</Definition>{' '}
									<QuestionContext textSize="sm">
										(Emphysema/Chronic bronchitis)
									</QuestionContext>
								</p>
							),
							responsePlan: 5,
							codePriority: 1,
							enabled: true,
						},
						{
							suffix: 'O',
							text: <p>Other lung problems</p>,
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
						(&gt;= 1 + E-1 or D-1, 2, 3)
					</DispatcherText>{' '}
					If there is a <B>defibrillator</B>{' '}
					<QuestionContext textSize="sm">(AED)</QuestionContext>{' '}
					available, <B>send</B> someone to get it <B>now</B> in case
					we need it later.
				</p>
			),
		},
		{
			text: (
				<p>
					<DispatcherText span>
						(&gt;= 1 + E-1 or D-1, 2, 3)
					</DispatcherText>{' '}
					If **pronoun** has a <B>prescribed inhaler or nebulizer</B>{' '}
					for these <B>use it now/again</B>.
				</p>
			),
			firstPersonText: (
				<p>
					<DispatcherText span>
						(&gt;= 1 + E-1 or D-1, 2, 3)
					</DispatcherText>{' '}
					If you have a <B>prescribed inhaler or nebulizer</B> for
					these <B>use it now/again</B>.
				</p>
			),
		},
		{
			text: (
				<p>
					<DispatcherText span>
						(Patient medication requested and Alert)
					</DispatcherText>{' '}
					Remind **pronoun3** to do what **pronoun2**{' '}
					<B>doctor has instructed</B> for these situations.
				</p>
			),
			firstPersonText: (
				<p>
					<DispatcherText span>
						(Patient medication requested and Alert)
					</DispatcherText>{' '}
					Remind to do what your doctor has instructed for these
					situations.
				</p>
			),
		},
		{
			text: (
				<p>
					<DispatcherText span>
						(Special equipment/instructions not yet used)
					</DispatcherText>{' '}
					Advise **pronoun3** to <B>use</B> that <B>treatment now</B>.
				</p>
			),
			firstPersonText: (
				<p>
					<DispatcherText span>
						(Special equipment/instructions not yet used)
					</DispatcherText>{' '}
					<B>Use</B> that <B>treatment now</B>.
				</p>
			),
		},
	],
	critPdis: [
		{
			text: (
				<p>
					Utilize the <B>Aspirin Diagnostic & Instruction Tool</B> -{' '}
					<span className="text-red-500">if authorized</span> by local{' '}
					<B>Medical Control</B>{' '}
					<span className="text-red-500">and</span> the{' '}
					<B>chest pain/discomfort</B> (<B>HEART ATTACK symptoms)</B>{' '}
					patient is <B>functionally alert</B>, &gt;={' '}
					<B>16 years old</B>, <B>not pregnant</B>, and has <B>no</B>{' '}
					reported <B>STROKE symptoms</B>.
				</p>
			),
		},
	],
	dlsLinks: [
		{
			text: <p className="font-bold">Unconscious</p>,
			goto: 'NABC-1',
		},
	],
}
