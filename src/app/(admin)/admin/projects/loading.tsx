import { AdminSidebar } from "@/app/(admin)/_components/admin-sidebar";
import Header from "@/app/(admin)/_components/header";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { Skeleton } from "@/components/ui/skeleton";
import ProjectsTableSkeleton from "../../_components/skeletons/projects-table-skeleton";

export default function Loading() {
	return (
		<div className="flex min-h-svh bg-gray-900 text-gray-100">
			<SidebarProvider>
				<AdminSidebar />
				<SidebarInset className="bg-gray-900/90">
					<Header />
					<main className="flex flex-1 flex-col gap-6 bg-gray-900/60 p-4 md:p-8">
						<div className="space-y-8 rounded-3xl border border-white/5 bg-gray-900/80 p-6 shadow-[0_0_60px_rgba(13,148,136,0.08)]">
							<div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
								<div className="space-y-2">
									<Skeleton className="h-7 w-56" />
									<Skeleton className="h-4 w-80" />
								</div>
								<Skeleton className="h-11 w-36" />
							</div>

							<ProjectsTableSkeleton />
						</div>
					</main>
				</SidebarInset>
			</SidebarProvider>
		</div>
	);
}
