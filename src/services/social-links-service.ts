import type { z } from "zod";
import { socialLinksRepository } from "@/repository/social-links-repository";
import type { SocialLinksFormSchema } from "@/schema/social-links-schema";
import type { AdminFormActionResult } from "@/types/admin-form";
import { uploadPublicFile } from "@/utils/file-upload";

import { BaseService } from "./base-service";

type SocialLinksCreatePayload = z.output<typeof SocialLinksFormSchema>;

interface CreateSocialLinksResult {
	count: number;
}

class SocialLinksService extends BaseService {
	constructor() {
		super("SocialLinksService");
	}

	public async create(
		data: SocialLinksCreatePayload,
	): Promise<AdminFormActionResult<CreateSocialLinksResult>> {
		return this.execute<SocialLinksCreatePayload, CreateSocialLinksResult>(
			data,
			async (payload) => {
				const profileId = await socialLinksRepository.findRootProfileId();

				const items = [
					{
						label: payload.gmailLabel,
						url: payload.gmailUrl,
						iconFile: payload.gmailIcon,
						sortOrder: parseInt(payload.gmailSortOrder) || 0,
					},
					{
						label: payload.linkedinLabel,
						url: payload.linkedinUrl,
						iconFile: payload.linkedinIcon,
						sortOrder: parseInt(payload.linkedinSortOrder) || 1,
					},
					{
						label: payload.whatsappLabel,
						url: payload.whatsappUrl,
						iconFile: payload.whatsappIcon,
						sortOrder: parseInt(payload.whatsappSortOrder) || 2,
					},
					{
						label: payload.messengerLabel,
						url: payload.messengerUrl,
						iconFile: payload.messengerIcon,
						sortOrder: parseInt(payload.messengerSortOrder) || 3,
					},
				];

				const preparedItems = await Promise.all(
					items.map(async (item) => ({
						label: item.label,
						url: item.url,
						icon: await uploadPublicFile("social-icons", item.iconFile),
						sortOrder: item.sortOrder,
						profileId,
					})),
				);

				const result =
					await socialLinksRepository.createManyForProfile(preparedItems);

				return { count: result.count };
			},
			{
				activity: "create",
				successMessage: "Social links created successfully",
				errorMessage: "Failed to create social links",
			},
		);
	}
}

export const socialLinksService = new SocialLinksService();
