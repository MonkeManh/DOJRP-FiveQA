export default function DispatcherText({
	children,
	span = false,
}: {
	children: React.ReactNode
	span?: boolean
}) {
	return span ? (
		<span className="font-bold text-blue-700 dark:text-blue-500">
			{children}
		</span>
	) : (
		<p className="font-bold text-blue-700 dark:text-blue-500">{children}</p>
	)
}
