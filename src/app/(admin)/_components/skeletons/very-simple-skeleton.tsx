import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import type { SkeletonProps } from "@/types/skeleton";

export default function VerySimpleSkeleton({
	className,
	showHeader = true,
	showHeaderDescription = true,
	showHeaderButton = true,
}: SkeletonProps) {
	return (
		<div className={cn("space-y-6", className)}>
			<div className="flex justify-between">
				<div className="flex flex-col space-y-2">
					{showHeader && <Skeleton className="h-8 w-48 bg-gray-800/40" />}
					{showHeaderDescription && (
						<Skeleton className="h-4 w-72 bg-gray-800/40" />
					)}
					{showHeaderDescription && (
						<Skeleton className="h-4 w-72 bg-gray-800/40" />
					)}
					{showHeaderDescription && (
						<Skeleton className="h-4 w-72 bg-gray-800/40" />
					)}
				</div>

				<div className="flex justify-end">
					{showHeaderButton && <Skeleton className="h-9 w-32 bg-gray-800/40" />}
				</div>
			</div>

			<div className="mt-16 space-y-4 rounded-2xl border border-white/10 bg-gray-900/60 p-4">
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

			<div className="flex justify-end gap-3 pt-2">
				<Skeleton className="h-14 w-44 bg-gray-800/40" />
				<Skeleton className="h-14 w-44 bg-gray-800/40" />
			</div>
		</div>
	);
}
