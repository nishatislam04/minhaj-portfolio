import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import type { SkeletonProps } from "@/types/skeleton";

const TABLE_COLUMNS = [
	"Title",
	"Company",
	"Year",
	"Status",
	"Featured",
	"Actions",
];

const ROW_KEYS = ["one", "two", "three", "four", "five"] as const;

export default function ProjectsTableSkeleton({ className }: SkeletonProps) {
	return (
		<div className={cn("space-y-8", className)}>
			<div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
				<div className="space-y-2">
					<Skeleton className="h-4 w-72" />
					<Skeleton className="h-4 w-56" />
				</div>
				<Skeleton className="h-10 w-32" />
			</div>

			<div className="overflow-hidden rounded-2xl border border-white/10 bg-gray-900/60">
				<div className="grid grid-cols-6 gap-4 border-white/5 border-b px-4 py-3 text-sm">
					{TABLE_COLUMNS.map((column) => (
						<div key={column} className="flex items-center">
							<Skeleton className="h-4 w-20" />
						</div>
					))}
				</div>

				<div className="divide-y divide-white/5">
					{ROW_KEYS.map((key) => (
						<div
							key={`projects-row-${key}`}
							className="grid grid-cols-6 gap-4 px-4 py-4 text-sm"
						>
							<Skeleton className="h-4 w-32" />
							<Skeleton className="h-4 w-24" />
							<Skeleton className="h-4 w-14" />
							<Skeleton className="h-4 w-16" />
							<Skeleton className="h-5 w-20 rounded-full" />
							<div className="flex justify-end">
								<Skeleton className="h-9 w-24" />
							</div>
						</div>
					))}
				</div>
			</div>
		</div>
	);
}
