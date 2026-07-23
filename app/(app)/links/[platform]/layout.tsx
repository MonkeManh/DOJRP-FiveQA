// Required for a dynamic segment under output: 'export'. Unlike
// communities/[slug] (arbitrary, created after the app ships), the only
// valid values here are the two known platforms this route redirects for.
export function generateStaticParams() {
	return [{ platform: 'discord' }, { platform: 'patreon' }]
}

export default function LinksLayout({
	children,
}: {
	children: React.ReactNode
}) {
	return children
}
