import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import type { SkeletonProps } from "@/types/skeleton";

const STRAIGHT_INPUT_KEYS = [
	"first",
	"second",
	"third",
	"fourth",
	"fifth",
] as const;

export default function StraightSkeleton({
	className,
	showHeader = true,
	showHeaderDescription = true,
	showHeaderButton = true,
	reduceSpacing = false,
}: SkeletonProps) {
	return (
		<div className={cn("space-y-6", className)}>
			<div
				className={cn("mb-16 flex justify-between", reduceSpacing && "mb-4")}
			>
				<div className="flex flex-col space-y-4">
					{showHeader && <Skeleton className="h-8 w-60 bg-gray-800/60" />}
					{showHeaderDescription && (
						<Skeleton className="h-4 w-96 bg-gray-800/60" />
					)}
					{showHeaderDescription && (
						<Skeleton className="h-4 w-96 bg-gray-800/60" />
					)}
					{showHeaderDescription && (
						<Skeleton className="h-4 w-96 bg-gray-800/60" />
					)}
				</div>

				<div className="flex justify-end self-end">
					{showHeaderButton && (
						<Skeleton className="h-12 w-32 bg-gray-800/60" />
					)}
				</div>
			</div>

			<div className="space-y-5">
				{STRAIGHT_INPUT_KEYS.map((key) => (
					<div key={`straight-input-${key}`} className="mb-6 space-y-3">
						<Skeleton className="h-7 w-[20%] min-w-22 bg-gray-800/60" />
						<Skeleton className="h-12 w-full bg-gray-800/60" />
					</div>
				))}
			</div>

			<div className="flex justify-center pt-2">
				<Skeleton className="h-11 w-[30%] min-w-26 bg-gray-800/60" />
			</div>
		</div>
	);
}
