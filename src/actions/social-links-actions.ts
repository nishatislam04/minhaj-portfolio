"use server";

// import { cacheLife, cacheTag, revalidateTag, updateTag } from "next/cache";
import type { SocialLinksFormInput } from "@/schema/social-links-schema";
import { socialLinksService } from "@/services/social-links-service";
import { socialLinksValidation } from "@/validation/social-links-validation";

export const createSocialLinks = async (data: SocialLinksFormInput) => {
	const validationResults = socialLinksValidation.validateCreate(data);

	if (!validationResults.success) return validationResults.error;

	const serviceResult = await socialLinksService.create(validationResults.data);

	return serviceResult;
};

export async function getSocialLinks() {
	// "use cache";
	// cacheTag("social-links");
	// cacheLife("weeks");
	const result = await socialLinksService.getAll();
	return result;
}

export async function updateSocialLinks(
	formData: SocialLinksFormInput,
	existingLinks: Array<{
		id: string;
		label: string;
		url: string;
		icon?: string | null;
		sortOrder: number;
		profileId?: string | null;
	}>,
) {
	const validationResults = socialLinksValidation.validateUpdate(formData);

	if (!validationResults.success) return validationResults.error;

	const serviceResult = await socialLinksService.update(
		validationResults.data,
		existingLinks,
	);

	return serviceResult;
}
