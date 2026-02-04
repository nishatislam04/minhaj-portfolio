import { notFound } from "next/navigation";
import type { ReactElement } from "react";

import { getAdminProjectById } from "@/actions/project-actions";
import { AdminPageShell } from "@/app/(admin)/_components/admin-page-shell";
import { ProjectDetail } from "@/app/(admin)/admin/projects/[id]/view/_components/project-detail";

interface ViewProjectPageProps {
	params: { id: string };
}

export default async function ViewProjectPage({
	params,
}: ViewProjectPageProps): Promise<ReactElement> {
	const { id } = params;
	const result = await getAdminProjectById(id);

	if (!result.success) notFound();

	return (
		<AdminPageShell
			title="View project"
			description="Inspect a single project with its rich details and media."
		>
			<ProjectDetail project={result.data} />
		</AdminPageShell>
	);
}
