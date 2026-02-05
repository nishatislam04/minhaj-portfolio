import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import type { SkeletonProps } from "@/types/skeleton";

export default function SimpleSkeleton({
	className,
	showHeader = true,
	showHeaderDescription = true,
}: SkeletonProps) {
	return (
		<div className={cn("space-y-6", className)}>
			<div className="space-y-2">
				{showHeader && <Skeleton className="h-8 w-48 bg-gray-800/40" />}
				{showHeaderDescription && (
					<Skeleton className="h-4 w-80 bg-gray-800/40" />
				)}
			</div>

			<div className="space-y-6 rounded-2xl border border-white/10 bg-gray-900/60 p-6">
				<div className="mb-8 grid gap-4 md:grid-cols-3">
					<div className="mb-6 space-y-3">
						<Skeleton className="h-7 w-[70%] min-w-22 bg-gray-800/60" />
						<Skeleton className="h-12 w-full bg-gray-800/40" />
					</div>
					<div className="mb-6 space-y-3">
						<Skeleton className="h-7 w-[70%] min-w-22 bg-gray-800/60" />
						<Skeleton className="h-12 w-full bg-gray-800/40" />
					</div>
					<div className="mb-6 space-y-3">
						<Skeleton className="h-7 w-[70%] min-w-22 bg-gray-800/60" />
						<Skeleton className="h-12 w-full bg-gray-800/40" />
					</div>
				</div>
				<div className="grid gap-4 md:grid-cols-3">
					<div className="mb-6 space-y-3">
						<Skeleton className="h-7 w-[70%] min-w-22 bg-gray-800/60" />
						<Skeleton className="h-12 w-full bg-gray-800/40" />
					</div>
					<div className="mb-6 space-y-3">
						<Skeleton className="h-7 w-[70%] min-w-22 bg-gray-800/60" />
						<Skeleton className="h-12 w-full bg-gray-800/40" />
					</div>
					<div className="mb-6 space-y-3">
						<Skeleton className="h-7 w-[70%] min-w-22 bg-gray-800/60" />
						<Skeleton className="h-12 w-full bg-gray-800/40" />
					</div>
				</div>
			</div>

			<div className="flex justify-center pt-2">
				<Skeleton className="h-11 w-[30%] min-w-26 bg-gray-800/60" />
			</div>
		</div>
	);
}
