interface AnswerDisplayProps {
	type?: 'default' | 'subChiefComplaint' | 'prioritySx' | 'safety'
	children: React.ReactNode
}

export default function AnswerDisplay({
	type = 'default',
	children,
}: AnswerDisplayProps) {
	const baseClasses = 'font-semibold'
	let colorClasses = ''
	switch (type) {
		case 'default':
			break
		case 'subChiefComplaint':
			colorClasses = 'text-green-500'
			break
		case 'prioritySx':
			colorClasses = 'text-blue-700 dark:text-blue-500'
			break
		case 'safety':
			colorClasses = 'text-red-500 dark:text-red-500'
			break
	}

	return <p className={`${baseClasses} ${colorClasses}`}>{children}</p>
}
