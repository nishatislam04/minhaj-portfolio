import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import type { SkeletonProps } from "@/types/skeleton";

export default function ModerateSkeleton({
	className,
	showHeader = true,
	showHeaderDescription = true,
}: SkeletonProps) {
	return (
		<div className={cn("space-y-8", className)}>
			<div className="space-y-3">
				{showHeader && <Skeleton className="h-8 w-60 bg-gray-800/40" />}
				{showHeaderDescription && (
					<Skeleton className="h-4 w-5/6 bg-gray-800/40" />
				)}
				{showHeaderDescription && (
					<Skeleton className="h-4 w-5/6 bg-gray-800/40" />
				)}
				{showHeaderDescription && (
					<Skeleton className="h-4 w-5/6 bg-gray-800/40" />
				)}
				{showHeaderDescription && (
					<Skeleton className="h-4 w-5/6 bg-gray-800/40" />
				)}
			</div>

			<div className="space-y-6">
				<div className="grid gap-6 md:grid-cols-2">
					<div className="mb-6 space-y-3">
						<Skeleton className="h-7 w-[40%] min-w-22 bg-gray-800/60" />
						<Skeleton className="h-12 w-full bg-gray-800/40" />
					</div>

					<div className="mb-6 space-y-3">
						<Skeleton className="h-7 w-[40%] min-w-22 bg-gray-800/60" />
						<Skeleton className="h-12 w-full bg-gray-800/40" />
					</div>
				</div>
				<div className="grid gap-6 md:grid-cols-2">
					<div className="mb-6 space-y-3">
						<Skeleton className="h-7 w-[40%] min-w-22 bg-gray-800/60" />
						<Skeleton className="h-12 w-full bg-gray-800/40" />
					</div>
					<div className="mb-6 space-y-3">
						<Skeleton className="h-7 w-[40%] min-w-22 bg-gray-800/60" />
						<Skeleton className="h-12 w-full bg-gray-800/40" />
					</div>
				</div>
				<div className="grid gap-6 md:grid-cols-3">
					<div className="mb-6 space-y-3">
						<Skeleton className="h-7 w-[60%] min-w-22 bg-gray-800/60" />
						<Skeleton className="h-12 w-full bg-gray-800/40" />
					</div>
					<div className="mb-6 space-y-3">
						<Skeleton className="h-7 w-[60%] min-w-22 bg-gray-800/60" />
						<Skeleton className="h-12 w-full bg-gray-800/40" />
					</div>
					<div className="mb-6 space-y-3">
						<Skeleton className="h-7 w-[60%] min-w-22 bg-gray-800/60" />
						<Skeleton className="h-12 w-full bg-gray-800/40" />
					</div>
				</div>
				<div className="mb-6 space-y-3">
					<Skeleton className="h-7 w-[60%] min-w-22 bg-gray-800/60" />
					<Skeleton className="h-32 w-full bg-gray-800/40" />
				</div>
			</div>

			<div className="flex justify-center pt-8">
				<Skeleton className="h-11 w-[40%] min-w-26 bg-gray-800/60" />
			</div>
		</div>
	);
}
