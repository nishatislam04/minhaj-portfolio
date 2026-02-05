import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import type { SkeletonProps } from "@/types/skeleton";

const CARD_KEYS = ["one", "two", "three"] as const;

export default function WorkExperienceListingsSkeleton({ className }: SkeletonProps) {
	return (
		<div className={cn("space-y-8", className)}>
			<section className="space-y-4">
				<div className="flex items-start justify-between gap-4">
					<div className="space-y-2">
						<Skeleton className="h-6 w-48" />
						<Skeleton className="h-4 w-64" />
					</div>
					<Skeleton className="h-11 w-44" />
				</div>

				<div className="space-y-3">
					{CARD_KEYS.map((key) => (
						<div
							key={`work-exp-card-${key}`}
							className="relative flex flex-col gap-3 rounded-2xl border border-white/5 bg-gray-900/80 px-4 py-4"
						>
							<div className="flex items-start justify-between gap-3">
								<div className="space-y-2">
									<Skeleton className="h-4 w-40" />
									<Skeleton className="h-4 w-32" />
								</div>
								<div className="space-y-2 text-right">
									<Skeleton className="ml-auto h-4 w-24" />
									<Skeleton className="ml-auto h-3 w-20" />
								</div>
							</div>
							<Skeleton className="h-4 w-5/6" />
						</div>
					))}
				</div>
			</section>
		</div>
	);
}
