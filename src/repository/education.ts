import prisma from "@/lib/prisma";

import { BaseRepository } from "./base-repository";

import type { EducationServerInput } from "@/schema/education-schema";

interface EducationCreateArgs extends EducationServerInput {
	profileId: string;
}

export class EducationRepository extends BaseRepository {
	constructor() {
		super("EducationRepository");
	}

	public async findRootProfileId(): Promise<string> {
		const profile = await this.findFirst("findFirstProfile", prisma.profile, {
			select: { id: true },
		});
		if (!profile?.id) {
			throw new Error("Root profile not found. Create user info first.");
		}
		return profile.id;
	}

	public async findFirstForProfileOrdered(profileId: string) {
		return this.findFirst("findFirstEducation", prisma.education, {
			where: { profileId },
			orderBy: { sortOrder: "asc" },
		});
	}

	public async createForProfile(data: EducationCreateArgs) {
		return this.create("createEducation", prisma.education, {
			data,
		});
	}

	public async updateById(id: string, data: EducationServerInput) {
		return this.update("updateEducation", prisma.education, {
			where: { id },
			data,
		});
	}
}

export const educationRepository = new EducationRepository();