interface QuestionContextProps {
	children: React.ReactNode
	textSize?: 'sm' | 'base' | 'lg'
}

export default function QuestionContext({
	children,
	textSize = 'sm',
}: QuestionContextProps) {
	return <span className={`text-${textSize} text-red-700`}>{children}</span>
}
