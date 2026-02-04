import { AdminPageShell } from "@/app/(admin)/_components/admin-page-shell";
import { ProjectCreateForm } from "@/app/(admin)/admin/projects/create/_components/project-create-form";

export default function CreateProjectPage() {
	return (
		<AdminPageShell
			title="Create project"
			description="Add a new portfolio or client project to your admin data."
		>
			<div className="space-y-8">
				<p className="max-w-2xl text-gray-400 text-sm">
					Define the core metadata for this project now (title, company, year,
					status, and category). You can enrich the case study content and media
					later without changing this UI.
				</p>
				<ProjectCreateForm />
			</div>
		</AdminPageShell>
	);
}
