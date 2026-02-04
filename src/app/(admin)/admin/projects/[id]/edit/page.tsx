import { notFound } from "next/navigation";
import type { ReactElement } from "react";

import { getAdminProjectById } from "@/actions/project-actions";
import { AdminPageShell } from "@/app/(admin)/_components/admin-page-shell";
import { ProjectEditForm } from "@/app/(admin)/admin/projects/[id]/edit/_components/project-edit-form";

interface EditProjectPageProps {
	params: { id: string };
}

export default async function EditProjectPage({
	params,
}: EditProjectPageProps): Promise<ReactElement> {
	const { id } = params;
	const result = await getAdminProjectById(id);

	if (!result.success) notFound();

	return (
		<AdminPageShell
			title="Edit project"
			description="Update project metadata, visibility, and ordering."
		>
			<ProjectEditForm project={result.data} />
		</AdminPageShell>
	);
}
