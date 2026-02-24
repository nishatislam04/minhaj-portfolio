import type { z } from "zod";
import type { SocialLink } from "@/generated/client";
import { socialLinksRepository } from "@/repository/social-links-repository";
import type { SocialLinksFormSchema } from "@/schema/social-links-schema";
import type { AdminFormActionResult } from "@/types/admin-form";
import { uploadPublicFile } from "@/utils/file-upload";
import { BaseService } from "./base-service";

type SocialLinksCreatePayload = z.output<typeof SocialLinksFormSchema>;

interface CreateSocialLinksResult {
	count: number;
}

interface ExistingSocialLink {
	id: string;
	label: string;
	url: string;
	icon?: string | null;
	sortOrder: number;
	profileId?: string | null;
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

	public async update(
		data: SocialLinksCreatePayload,
		existingLinks: ExistingSocialLink[],
	): Promise<AdminFormActionResult<CreateSocialLinksResult>> {
		return this.execute<
			SocialLinksCreatePayload & { existingLinks: ExistingSocialLink[] },
			CreateSocialLinksResult
		>(
			{ ...data, existingLinks },
			async (payload) => {
				const profileId = await socialLinksRepository.findRootProfileId();

				const findExistingIcon = (keyword: string) =>
					payload.existingLinks.find((link) =>
						link.label.toLowerCase().includes(keyword.toLowerCase()),
					)?.icon;

				const items = [
					{
						label: payload.gmailLabel,
						url: payload.gmailUrl,
						iconFile: payload.gmailIcon,
						sortOrder: parseInt(payload.gmailSortOrder) || 0,
						previousIcon: findExistingIcon("gmail"),
					},
					{
						label: payload.linkedinLabel,
						url: payload.linkedinUrl,
						iconFile: payload.linkedinIcon,
						sortOrder: parseInt(payload.linkedinSortOrder) || 1,
						previousIcon: findExistingIcon("linkedin"),
					},
					{
						label: payload.whatsappLabel,
						url: payload.whatsappUrl,
						iconFile: payload.whatsappIcon,
						sortOrder: parseInt(payload.whatsappSortOrder) || 2,
						previousIcon: findExistingIcon("whatsapp"),
					},
					{
						label: payload.messengerLabel,
						url: payload.messengerUrl,
						iconFile: payload.messengerIcon,
						sortOrder: parseInt(payload.messengerSortOrder) || 3,
						previousIcon: findExistingIcon("messenger"),
					},
				];

				const preparedItems = await Promise.all(
					items.map(async (item) => ({
						label: item.label,
						url: item.url,
						icon:
							item.iconFile && item.iconFile.size > 0
								? await uploadPublicFile("social-icons", item.iconFile)
								: (item.previousIcon ?? undefined),
						sortOrder: item.sortOrder,
						profileId,
					})),
				);

				const result = await socialLinksRepository.replaceAllForProfile(
					profileId,
					preparedItems,
				);

				return { count: result.count };
			},
			{
				activity: "update",
				successMessage: "Social links updated successfully",
				errorMessage: "Failed to update social links",
			},
		);
	}

	public async getAll() {
		return this.execute(
			null,
			async () => {
				const items = await socialLinksRepository.findAllOrdered();
				return items.filter((item): item is SocialLink => item !== null);
			},
			{
				activity: "getAll",
				successMessage: "Social links fetched successfully",
				errorMessage: "Failed to fetch social links",
			},
		);
	}
}

export const socialLinksService = new SocialLinksService();
