import Link from "next/link";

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

interface ProjectRow {
	id: string;
	title: string;
	company?: string | null;
	year?: string | null;
	status?: string | null;
	featured?: boolean | null;
}

interface ProjectsTableProps {
	projects: ProjectRow[];
}

export default function ProjectsTable({ projects }: ProjectsTableProps) {
	return (
		<section className="mt-6 space-y-4">
			<div className="flex items-center justify-between">
				<h3 className="font-semibold text-base text-gray-100">Existing projects</h3>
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
					Projects are ordered by sort order and priority. Use the edit page to
					fine-tune details.
				</TableCaption>
			</Table>
		</section>
	);
}
