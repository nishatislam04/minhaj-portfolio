import ModerateSkeleton from "@/app/(admin)/_components/skeletons/moderate-skeleton";
import Header from "@/app/(admin)/_components/header";
import { AdminSidebar } from "@/app/(admin)/_components/admin-sidebar";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";

export default function Loading() {
	return (
		<div className="flex min-h-svh bg-gray-900 text-gray-100">
			<SidebarProvider>
				<AdminSidebar />
				<SidebarInset className="bg-gray-900/90">
					<Header />
					<main className="flex flex-1 flex-col gap-6 bg-gray-900/60 p-4 md:p-8">
						<div className="rounded-3xl border border-white/5 bg-gray-900/80 p-6 shadow-[0_0_60px_rgba(13,148,136,0.08)]">
							<ModerateSkeleton />
						</div>
					</main>
				</SidebarInset>
			</SidebarProvider>
		</div>
	);
}
