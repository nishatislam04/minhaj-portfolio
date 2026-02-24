"use server";

// import { cacheLife, cacheTag, revalidateTag, updateTag } from "next/cache";

import type { ProfileStatsFormInput } from "@/schema/profile-stats-schema";
import { profileStatsService } from "@/services/profile-stats";
import type { AdminFormActionResult } from "@/types/admin-form";
import type { ProfileStatsMutationResult } from "@/types/profile-stats";
import { profileStatsValidation } from "@/validation/profile-stats";

export const getProfileStats = async () => {
	// "use cache";
	// cacheTag("profile-stats");
	// cacheLife("weeks");
	return await profileStatsService.get();
};

export const createProfileStats = async (
	formData: ProfileStatsFormInput,
): Promise<AdminFormActionResult<ProfileStatsMutationResult>> => {
	const validationResults = profileStatsValidation.validateCreate(formData);

	if (!validationResults.success) return validationResults.error;

	const serviceResult = await profileStatsService.upsert(
		validationResults.data,
	);

	return serviceResult as AdminFormActionResult<ProfileStatsMutationResult>;
};
