import { profileStatsRepository } from "@/repository/profile-stats";
import type { ProfileStatsFormInput } from "@/schema/profile-stats-schema";
import type { AdminFormActionResult } from "@/types/admin-form";
import type {
	ProfileStatsDTO,
	ProfileStatsMutationResult,
} from "@/types/profile-stats";

import { BaseService } from "./base-service";

type ProfileStatsFormPayload = ProfileStatsFormInput;

class ProfileStatsService extends BaseService {
	constructor() {
		super("ProfileStatsService");
	}

	public async get(): Promise<
		AdminFormActionResult<{ stats: ProfileStatsDTO | null }>
	> {
		return this.execute<null, { stats: ProfileStatsDTO | null }>(
			null,
			async () => {
				const profileId = await profileStatsRepository.findRootProfileId();
				const stats =
					await profileStatsRepository.findFirstForProfile(profileId);

				if (!stats) return { stats: null };

				return {
					stats: {
						id: stats.id,
						profileId: stats.profileId,
						experienceLabel: stats.experienceLabel,
						projectsCompletedLabel: stats.projectsCompletedLabel,
						technologiesLabel: stats.technologiesLabel,
						clientSatisfactionLabel: stats.clientSatisfactionLabel,
					},
				};
			},
			{
				activity: "get",
				successMessage: "Profile stats fetched successfully",
				errorMessage: "Failed to fetch profile stats",
			},
		);
	}

	public async upsert(
		data: ProfileStatsFormPayload,
	): Promise<AdminFormActionResult<ProfileStatsMutationResult>> {
		return this.execute<ProfileStatsFormPayload, ProfileStatsMutationResult>(
			data,
			async (payload) => {
				const profileId = await profileStatsRepository.findRootProfileId();

				await profileStatsRepository.upsertForProfile({
					profileId,
					experienceLabel: payload.experienceLabel,
					projectsCompletedLabel: payload.projectsCompletedLabel,
					technologiesLabel: payload.technologiesLabel,
					clientSatisfactionLabel: payload.clientSatisfactionLabel,
				});

				return {
					success: true,
					message: "Profile stats updated successfully",
				};
			},
			{
				activity: "upsert",
				successMessage: "Profile stats updated successfully",
				errorMessage: "Failed to update profile stats",
			},
		);
	}
}

export const profileStatsService = new ProfileStatsService();
