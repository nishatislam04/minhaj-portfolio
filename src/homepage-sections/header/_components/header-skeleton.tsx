import { Skeleton } from "@/components/ui/skeleton";

export function HeaderSkeleton() {
	return (
		<div className="fixed top-3 z-20 flex w-full items-center justify-center">
			<nav className="flex gap-1 rounded-full border border-white/10 bg-gray-800/10 p-0.5 backdrop-blur-sm">
				<Skeleton className="h-8 w-18 rounded-full bg-gray-800 px-4 py-1.5 font-sans font-semibold text-sm text-white/70 transition-colors duration-300 hover:bg-white/10 hover:text-white" />
				<Skeleton className="h-8 w-18 rounded-full bg-gray-800 px-4 py-1.5 font-sans font-semibold text-sm text-white/70 transition-colors duration-300 hover:bg-white/10 hover:text-white" />
				<Skeleton className="h-8 w-18 rounded-full bg-gray-800 px-4 py-1.5 font-sans font-semibold text-sm text-white/70 transition-colors duration-300 hover:bg-white/10 hover:text-white" />
				<Skeleton className="h-8 w-18 rounded-full bg-gray-800 px-4 py-1.5 font-sans font-semibold text-sm text-white/70 transition-colors duration-300 hover:bg-white/10 hover:text-white" />
			</nav>
		</div>
	);
}
