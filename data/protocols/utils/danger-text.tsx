interface DangerTextProps {
	children: React.ReactNode
}

export default function DangerText({ children }: DangerTextProps) {
	return (
		<p className="font-bold text-red-500 dark:text-red-500">{children}</p>
	)
}
