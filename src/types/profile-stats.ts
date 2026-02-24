export type ProfileStatsDTO = {
  id: string;
  profileId: string;
  experienceLabel: string | null;
  projectsCompletedLabel: string | null;
  technologiesLabel: string | null;
  clientSatisfactionLabel: string | null;
};

export interface ProfileStatsMutationResult {
  success: true;
  message: string;
}
