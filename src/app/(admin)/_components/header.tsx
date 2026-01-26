import { SidebarTrigger } from "@/components/ui/sidebar";

export default function Header() {
	return (
		<header className="flex h-20 items-center gap-4 border-white/10 border-b bg-gray-900/80 px-6 backdrop-blur-sm">
			<div className="flex w-full items-center justify-between gap-3">
				<SidebarTrigger className="bg-gray-900/80 text-gray-200 hover:bg-white/10">
					Menu
				</SidebarTrigger>
				<div className="ml-4 space-y-1">
					<p className="text-emerald-300 text-sm uppercase tracking-[0.3em]">
						Control Center
					</p>
					<h1 className="font-semibold text-2xl text-white">
						Portfolio Administration
					</h1>
				</div>
				<p className="ml-auto text-gray-400 text-sm">minhajul islam nishat</p>
			</div>
		</header>
	);
}
