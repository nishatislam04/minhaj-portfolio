import Link from "next/link";
import type { ReactElement } from "react";

import { getAdminProjects } from "@/actions/project-actions";
import { AdminPageShell } from "@/app/(admin)/_components/admin-page-shell";
import { Button } from "@/components/ui/button";
import ProjectsEmptyState from "./_components/projects-empty-state";
import ProjectsTable from "./_components/projects-table";

export default async function ProjectsPage(): Promise<ReactElement> {
	const result = await getAdminProjects();
	const projects = result.success ? result.data : [];

	return (
		<AdminPageShell
			title="Projects"
			description="Manage portfolio and client projects displayed on the public site."
		>
			<div className="space-y-8">
				<div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
					<div className="space-y-1">
						<p className="max-w-2xl text-gray-400 text-sm">
							Add, reorder, and update your case studies and portfolio entries.
						</p>
					</div>
					<Link href="/admin/projects/create">
						<Button type="button" size="lg" className="cursor-pointer">
							Add project
						</Button>
					</Link>
				</div>

				{projects.length === 0 ? (
					<ProjectsEmptyState />
				) : (
					<ProjectsTable projects={projects} />
				)}
			</div>
		</AdminPageShell>
	);
}
