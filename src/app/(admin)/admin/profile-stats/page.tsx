import { Suspense } from "react";
import { getProfileStats } from "@/actions/profile-stats-actions";
import { AdminPageShell } from "@/app/(admin)/_components/admin-page-shell";
import StraightSkeleton from "@/app/(admin)/_components/skeletons/straight-skeleton";
import type { ProfileStatsDTO } from "@/types/profile-stats";
import ProfileStatsForm from "./_components/profile-stats-form";

const emptyStats: ProfileStatsDTO = {
	id: "",
	profileId: "",
	experienceLabel: null,
	projectsCompletedLabel: null,
	technologiesLabel: null,
	clientSatisfactionLabel: null,
};

export default async function ProfileStatsPage() {
	const result = await getProfileStats();
	const stats =
		result.success && result.data?.stats ? result.data.stats : emptyStats;

	return (
		<AdminPageShell title="Profile Stats">
			<Suspense
				fallback={
					<StraightSkeleton
						showHeader={false}
						showHeaderDescription={false}
						showHeaderButton={false}
						reduceSpacing={true}
					/>
				}
			>
				<ProfileStatsForm stats={stats} />
			</Suspense>
		</AdminPageShell>
	);
}
