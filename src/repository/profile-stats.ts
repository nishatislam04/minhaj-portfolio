import prisma from "@/lib/prisma";

import { BaseRepository } from "./base-repository";

interface ProfileStatsUpsertArgs {
  profileId: string;
  experienceLabel: string;
  projectsCompletedLabel: string;
  technologiesLabel: string;
  clientSatisfactionLabel: string;
}

export class ProfileStatsRepository extends BaseRepository {
  constructor() {
    super("ProfileStatsRepository");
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

  public async findFirstForProfile(profileId: string) {
    return this.findFirst("findFirstProfileStats", prisma.profileStats, {
      where: { profileId },
    });
  }

  public async upsertForProfile(data: ProfileStatsUpsertArgs) {
    return this.upsert("upsertProfileStats", prisma.profileStats, {
      where: { profileId: data.profileId },
      update: {
        experienceLabel: data.experienceLabel,
        projectsCompletedLabel: data.projectsCompletedLabel,
        technologiesLabel: data.technologiesLabel,
        clientSatisfactionLabel: data.clientSatisfactionLabel,
      },
      create: data,
    });
  }
}

export const profileStatsRepository = new ProfileStatsRepository();
