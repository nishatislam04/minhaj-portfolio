import { SidebarTrigger } from "@/components/ui/sidebar";

export default function Header() {
	return (
		<header className="flex h-16 items-center gap-4 border-white/10 border-b bg-gray-900/80 px-4 backdrop-blur-sm md:px-6">
			<div className="flex w-full items-center justify-between gap-3">
				<SidebarTrigger className="bg-gray-900/80 text-gray-200 hover:bg-white/10">
					Menu
				</SidebarTrigger>
				<div className="mr-auto ml-2">
					<p className="text-emerald-300 text-sm uppercase tracking-[0.3em]">
						Control Center
					</p>
				</div>
				<p className="text-gray-400 text-sm">minhajul islam</p>
			</div>
		</header>
	);
}
