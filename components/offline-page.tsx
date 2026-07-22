export function OfflinePage({ onRetry }: { onRetry: () => void }) {
	return (
		<main className="flex min-h-screen flex-col items-center justify-center gap-4 p-8 text-center">
			<h1 className="text-2xl font-semibold">No internet connection</h1>
			<p className="max-w-sm text-neutral-400">
				FiveQA needs an internet connection to sign in and sync. Check
				your connection and try again.
			</p>
			<button
				type="button"
				onClick={onRetry}
				className="rounded bg-neutral-100 px-4 py-2 text-neutral-900"
			>
				Try again
			</button>
		</main>
	)
}
