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

type SocialLinkRecord = Awaited<ReturnType<typeof prisma.socialLink.findFirst>>;

export class SocialLinksRepository extends BaseRepository {
	constructor() {
		super("SocialLinksRepository");
	}

	public async findRootProfileId(): Promise<string | null> {
		const profile = await this.findFirst("findFirstProfile", prisma.profile, {
			select: { id: true },
		});
		return profile?.id ?? null;
	}

	public async createManyForProfile(
		data: CreateSocialLinkArgs[],
	): Promise<CreateManySocialLinksResult> {
		return this.runOperation("createManySocialLinks", data, async (payload) => {
			const result = await prisma.socialLink.createMany({
				data: payload,
				skipDuplicates: true,
			});
			return { count: result.count };
		});
	}

	public async replaceAllForProfile(
		profileId: string | null,
		data: CreateSocialLinkArgs[],
	): Promise<CreateManySocialLinksResult> {
		return this.runOperation(
			"replaceAllSocialLinks",
			{ profileId, data },
			async (payload) => {
				const result = await prisma.$transaction(async (tx) => {
					await tx.socialLink.deleteMany({
						where: { profileId: payload.profileId },
					});

					const created = await tx.socialLink.createMany({
						data: payload.data,
						skipDuplicates: true,
					});

					return { count: created.count };
				});

				return result;
			},
		);
	}

	public async findAllOrdered(): Promise<SocialLinkRecord[]> {
		const result = await this.findMany(
			"findManySocialLinks",
			prisma.socialLink,
			{
				orderBy: { sortOrder: "asc" },
			},
		);
		return result as SocialLinkRecord[];
	}
}

export const socialLinksRepository = new SocialLinksRepository();
