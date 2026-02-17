import { Suspense } from "react";
import { getWorkExperiences } from "@/actions/work-experience-actions";
import { AdminPageShell } from "@/app/(admin)/_components/admin-page-shell";
import ModerateSkeleton from "../../_components/skeletons/moderate-skeleton";
import WorkExperienceListings from "./_components/work-experience-listings";
import WorkExperienceListingsSkeleton from "./_components/work-experience-listings-skeleton";
import CreateWorkExperiencePage from "./create/page";

/**
 * ! we need to fix the type in validation case on server side
 */
export default async function WorkExperiencePage() {
	const result = await getWorkExperiences();
	const experiences = result.success ? result.data : [];

	if (experiences?.length === 0)
		return (
			<Suspense fallback={<ModerateSkeleton />}>
				<CreateWorkExperiencePage />
			</Suspense>
		);

	return (
		<AdminPageShell
			title="Work Experience"
			description="Curate your professional timeline and highlight key accomplishments."
		>
			<Suspense fallback={<WorkExperienceListingsSkeleton />}>
				<WorkExperienceListings experiences={experiences ?? []} />
			</Suspense>
		</AdminPageShell>
	);
}
