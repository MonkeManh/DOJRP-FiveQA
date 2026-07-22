import { Geist_Mono, Inter } from 'next/font/google'

import { OfflineGate } from '@/components/offline-gate'
import { ThemeProvider } from '@/components/theme-provider'
import { DiscordAuthProvider } from '@/hooks/use-discord-auth'
import { EnvProvider } from '@/hooks/use-env'
import { env } from '@/lib/env'
import { cn } from '@/lib/utils'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' })

const fontMono = Geist_Mono({
	subsets: ['latin'],
	variable: '--font-mono',
})

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode
}>) {
	return (
		<html
			lang="en"
			suppressHydrationWarning
			className={cn(
				'antialiased',
				fontMono.variable,
				'font-sans',
				inter.variable
			)}
		>
			<body>
				<ThemeProvider>
					<OfflineGate>
						<EnvProvider value={env}>
							<DiscordAuthProvider>
								{children}
							</DiscordAuthProvider>
						</EnvProvider>
					</OfflineGate>
				</ThemeProvider>
			</body>
		</html>
	)
}
