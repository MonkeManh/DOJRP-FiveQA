'use client'

import dynamic from 'next/dynamic'

// The app is a Tauri-wrapped Next.js static export (no Next.js server at
// runtime), so route protection can't happen in middleware — there's no
// server to run it on. Gate client-side instead: redirect to sign-in until
// the Discord session is confirmed.
//
// Loaded with ssr: false: the auth check reads localStorage and listens for
// Tauri deep-link events, neither of which exist during the static export's
// server-side prerender.
const AuthGateInner = dynamic(
	() => import('./auth-gate-inner').then((mod) => mod.AuthGateInner),
	{ ssr: false }
)

export function AuthGate({ children }: { children: React.ReactNode }) {
	return <AuthGateInner>{children}</AuthGateInner>
}
