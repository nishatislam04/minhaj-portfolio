import prisma from "@/lib/prisma";

import { BaseRepository } from "./base-repository";

interface CreateSocialLinkArgs {
	label: string;
	url: string;
	icon?: string;
	sortOrder: number;
	profileId: string | null;
}

interface CreateManySocialLinksResult {
	count: number;
}

export class SocialLinksRepository extends BaseRepository {
	constructor() {
		super("SocialLinksRepository");
	}

	public async findRootProfileId(): Promise<string | null> {
		const profile = await this.findFirst(
			"findFirstProfile",
			prisma.profile,
			{ select: { id: true } },
		);
		return profile?.id ?? null;
	}

	public async createManyForProfile(
		data: CreateSocialLinkArgs[],
	): Promise<CreateManySocialLinksResult> {
		return this.runOperation(
			"createManySocialLinks",
			data,
			async (payload) => {
				const result = await prisma.socialLink.createMany({
					data: payload,
					skipDuplicates: true,
				});
				return { count: result.count };
			},
		);
	}
}

export const socialLinksRepository = new SocialLinksRepository();
