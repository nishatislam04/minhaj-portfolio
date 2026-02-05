import { Suspense } from "react";
import { getEducation } from "@/actions/education-actions";
import { AdminPageShell } from "@/app/(admin)/_components/admin-page-shell";
import ModerateSkeleton from "../../_components/skeletons/moderate-skeleton";
import EducationCreateForm from "./_components/education-create-form";
import EducationEditForm from "./_components/education-edit-form";

export default async function EducationPage() {
	const result = await getEducation();

	if (result.data === null) {
		return (
			<AdminPageShell
				title="Education"
				description="Maintain academic milestones and certifications showcased on the portfolio."
			>
				<Suspense
					fallback={
						<ModerateSkeleton
							showHeader={false}
							showHeaderDescription={false}
						/>
					}
				>
					<EducationCreateForm />
				</Suspense>
			</AdminPageShell>
		);
	}
	return (
		<AdminPageShell
			title="Education"
			description="Maintain academic milestones and certifications showcased on the portfolio."
		>
			<Suspense
				fallback={
					<ModerateSkeleton showHeader={false} showHeaderDescription={false} />
				}
			>
				<EducationEditForm education={result.data} />
			</Suspense>
		</AdminPageShell>
	);
}
