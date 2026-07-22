import { Radio } from 'lucide-react'
import NavbarTime from './navbar-time'
import ProfileMenu from './profile-menu'
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar'
import { Separator } from './ui/separator'

export default function DispatchNavbar() {
	return (
		<header className="border-border bg-background/95 supports-backdrop-filter:bg-background/60 sticky top-0 z-50 border-b px-2 backdrop-blur">
			<div className="flex h-14 items-center justify-between">
				<div className="flex items-center gap-3">
					<Avatar className="rounded-xs!">
						<AvatarImage
							src="/Logo.png"
							alt="FiveQA Logo"
							className="rounded-xs!"
						/>
					</Avatar>
					<Separator orientation="vertical" className="h-6" />
					<div className="flex items-center gap-2">
						<Radio className="h-5 w-5 text-green-500" />
						<h1 className="hidden text-lg font-semibold md:flex">
							Dispatch Console
						</h1>
					</div>
				</div>

				<NavbarTime className="absolute left-1/2 -translate-x-1/2" />

				<div className="flex items-center gap-3">
					<div className="flex items-center gap-2 text-sm">
						<span className="h-2 w-2 animate-pulse rounded-full bg-green-500" />
						<span className="text-muted-foreground hidden md:flex">
							System Online
						</span>
					</div>
					<Separator orientation="vertical" className="h-10" />
					<ProfileMenu />
					<Avatar>
						<AvatarImage
							src="https://r2.fivemanage.com/JM7erNmtgCA3JGFUvF60q/htOvg5V.png"
							alt="DOJRP"
						/>
						<AvatarFallback>DOJ</AvatarFallback>
					</Avatar>
				</div>
			</div>
		</header>
	)
}
