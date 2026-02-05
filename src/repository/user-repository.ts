import prisma from "@/lib/prisma";

import { BaseRepository } from "./base-repository";

interface CreateProfileArgs {
	firstName: string;
	lastName: string;
	email: string;
	title: string;
	bio: string;
	phone: string;
	locationLabel: string;
	locationLink: string;
	availability: string;
	slug: string;
}

interface ProfileSummary {
	id: string;
	slug?: string;
}

export class UserRepository extends BaseRepository {
	constructor() {
		super("UserRepository");
	}

	public createProfile(data: CreateProfileArgs): Promise<ProfileSummary> {
		return this.runOperation("createProfile", data, async (payload) => {
			const profile = await prisma.profile.create({
				data: payload,
				select: { id: true, slug: true },
			});
			return profile;
		});
	}

	public updateProfile(
		id: string,
		data: Partial<CreateProfileArgs>,
	): Promise<ProfileSummary> {
		const payload = { id, ...data };
		return this.runOperation(
			"updateProfile",
			payload,
			async ({ id, ...update }) => {
				const profile = await prisma.profile.update({
					where: { id },
					data: update,
					select: { id: true, slug: true },
				});
				return profile;
			},
		);
	}

	public deleteProfile(id: string): Promise<ProfileSummary> {
		return this.runOperation("deleteProfile", { id }, async ({ id }) => {
			const profile = await prisma.profile.delete({
				where: { id },
				select: { id: true, slug: true },
			});
			return profile;
		});
	}

	public findFirstProfile() {
		return this.runOperation("findFirstProfile", {}, async () => {
			return prisma.profile.findFirst({
				select: {
					id: true,
					firstName: true,
					lastName: true,
					email: true,
					title: true,
					bio: true,
					phone: true,
					locationLabel: true,
					locationLink: true,
					availability: true,
				},
			});
		});
	}
}

export const userRepository = new UserRepository();
