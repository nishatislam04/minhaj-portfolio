import prisma from "@/lib/prisma";

import { BaseRepository } from "./base-repository";

interface WorkExperienceCreateArgs {
	profileId: string;
	company: string;
	position: string;
	location: string;
	type: string;
	durationLabel: string;
	startLabel: string;
	endLabel: string;
	description: string;
	isCurrent: boolean;
	sortOrder: number;
	achievements: Array<{ value: string }>;
	technologies: Array<{ label: string; iconUrl?: string }>;
}

type WorkExperienceUpdateArgs = Omit<WorkExperienceCreateArgs, "profileId">;

export class WorkExperiencesRepository extends BaseRepository {
	constructor() {
		super("WorkExperiencesRepository");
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

	public async findAllForProfileOrdered(profileId: string) {
		return this.findMany("findManyWorkExperiences", prisma.workExperience, {
			where: { profileId },
			orderBy: { sortOrder: "asc" },
		});
	}

	public async createForProfile(data: WorkExperienceCreateArgs) {
		return this.create("createWorkExperience", prisma.workExperience, {
			data,
		});
	}

	public async updateById(id: string, data: WorkExperienceUpdateArgs) {
		return this.update("updateWorkExperience", prisma.workExperience, {
			where: { id },
			data,
		});
	}

	public async deleteById(id: string) {
		return this.delete("deleteWorkExperience", prisma.workExperience, {
			where: { id },
		});
	}
}

export const workExperiencesRepository = new WorkExperiencesRepository();
