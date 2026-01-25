import { Skeleton } from "@/components/ui/skeleton";

export function ProjectListingSkeleton() {
	return (
		<>
			{/* featured */}
			<div className="mb-12">
				<h3 className="mb-8 flex items-center gap-3 font-semibold text-2xl text-white">
					<span className="h-2 w-2 rounded-full bg-emerald-400"></span>
					Featured Projects
				</h3>
				<div className="grid gap-8 lg:grid-cols-2">
					<Skeleton className="h-96 w-full rounded-xl bg-gray-800"></Skeleton>
					<Skeleton className="h-96 w-full rounded-xl bg-gray-800"></Skeleton>
				</div>
			</div>
			{/* regular */}
			<div>
				<h3 className="mb-8 flex items-center gap-3 font-semibold text-2xl text-white">
					<span className="h-2 w-2 rounded-full bg-sky-400"></span>
					All Projects
				</h3>
				<div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
					<Skeleton className="h-96 w-full rounded-xl bg-gray-800"></Skeleton>
					<Skeleton className="h-96 w-full rounded-xl bg-gray-800"></Skeleton>
					<Skeleton className="h-96 w-full rounded-xl bg-gray-800"></Skeleton>
					<Skeleton className="h-96 w-full rounded-xl bg-gray-800"></Skeleton>
				</div>
			</div>
		</>
	);
}
