import Link from "next/link";
import type { ReactElement } from "react";

import { getAdminProjects } from "@/actions/project-actions";
import { AdminPageShell } from "@/app/(admin)/_components/admin-page-shell";
import { Button } from "@/components/ui/button";
import {
	Table,
	TableBody,
	TableCaption,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "@/components/ui/table";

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
					<div className="mt-8 rounded-2xl border border-white/10 border-dashed bg-gray-900/60 px-6 py-10 text-center">
						<p className="mb-3 text-base text-gray-300">
							You haven&apos;t added any projects yet.
						</p>
						<p className="mx-auto mb-6 max-w-xl text-gray-500 text-sm">
							Start by creating your first project. You can always refine the
							details later from the edit page.
						</p>
						<Link href="/admin/projects/create">
							<Button type="button" size="lg" className="cursor-pointer">
								Create first project
							</Button>
						</Link>
					</div>
				) : (
					<section className="mt-6 space-y-4">
						<div className="flex items-center justify-between">
							<h3 className="font-semibold text-base text-gray-100">
								Existing projects
							</h3>
							<p className="text-gray-500 text-xs">
								Click view or edit to inspect individual projects.
							</p>
						</div>

						<Table className="mt-2 text-sm">
							<TableHeader>
								<TableRow>
									<TableHead>Title</TableHead>
									<TableHead>Company</TableHead>
									<TableHead>Year</TableHead>
									<TableHead>Status</TableHead>
									<TableHead>Featured</TableHead>
									<TableHead className="text-right">Actions</TableHead>
								</TableRow>
							</TableHeader>
							<TableBody>
								{projects.map((project) => (
									<TableRow key={project.id}>
										<TableCell className="max-w-xs truncate font-medium text-gray-100">
											{project.title}
										</TableCell>
										<TableCell className="text-gray-300">
											{project.company ?? "—"}
										</TableCell>
										<TableCell className="text-gray-300">
											{project.year ?? "—"}
										</TableCell>
										<TableCell className="text-gray-300">
											{project.status ?? "—"}
										</TableCell>
										<TableCell>
											<span className="inline-flex items-center rounded-full bg-emerald-500/10 px-2.5 py-0.5 font-medium text-emerald-300 text-xs">
												{project.featured ? "Yes" : "No"}
											</span>
										</TableCell>
										<TableCell className="text-right">
											<div className="flex justify-end gap-2">
												<Link href={`/admin/projects/${project.id}/view`}>
													<Button
														variant="outline"
														size="sm"
														className="cursor-pointer border-white/10 text-xs"
													>
														View
													</Button>
												</Link>
												<Link href={`/admin/projects/${project.id}/edit`}>
													<Button
														variant="ghost"
														size="sm"
														className="cursor-pointer text-emerald-300 text-xs hover:text-emerald-200"
													>
														Edit
													</Button>
												</Link>
											</div>
										</TableCell>
									</TableRow>
								))}
							</TableBody>
							<TableCaption className="text-gray-500 text-xs">
								Projects are ordered by sort order and priority. Use the edit
								page to fine-tune details.
							</TableCaption>
						</Table>
					</section>
				)}
			</div>
		</AdminPageShell>
	);
}
