'use client'

import { useCallback, useEffect, useState } from 'react'
import { OfflinePage } from './offline-page'

// gstatic's generate_204 endpoint is the same lightweight connectivity probe
// Android/ChromeOS use to check for real internet access — navigator.onLine
// alone only reflects the network adapter's state (e.g. still reports
// "online" when connected to Wi-Fi with no actual route to the internet).
const PROBE_URL = 'https://www.gstatic.com/generate_204'
const PROBE_TIMEOUT_MS = 5000
const PROBE_INTERVAL_MS = 15000

export function OfflineGate({ children }: { children: React.ReactNode }) {
	const [isOnline, setIsOnline] = useState(true)

	const probe = useCallback(async () => {
		// Not relying on navigator.onLine alone: it only reflects the network
		// adapter's state, and still reports "online" on Wi-Fi with no actual
		// route to the internet. A real request is the only reliable check,
		// and it fails the same way whether the adapter or the route is down.
		try {
			const controller = new AbortController()
			const timeout = setTimeout(
				() => controller.abort(),
				PROBE_TIMEOUT_MS
			)
			await fetch(PROBE_URL, {
				mode: 'no-cors',
				cache: 'no-store',
				signal: controller.signal,
			})
			clearTimeout(timeout)
			setIsOnline(true)
		} catch {
			setIsOnline(false)
		}
	}, [])

	useEffect(() => {
		// Deferred rather than called directly: the effect body itself must
		// stay synchronous (react-hooks/set-state-in-effect) — probe's own
		// setState calls happen later, after its internal fetch settles.
		const initial = setTimeout(probe, 0)
		const interval = setInterval(probe, PROBE_INTERVAL_MS)
		window.addEventListener('online', probe)
		window.addEventListener('offline', probe)

		return () => {
			clearTimeout(initial)
			clearInterval(interval)
			window.removeEventListener('online', probe)
			window.removeEventListener('offline', probe)
		}
	}, [probe])

	if (!isOnline) return <OfflinePage onRetry={probe} />

	return children
}
