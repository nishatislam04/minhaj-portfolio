export type WorkExperienceTechnology = {
	label: string;
	iconUrl?: string;
};

export type WorkExperienceAchievement = {
	value: string;
};

export type WorkExperienceDTO = {
	id: string;
	company: string;
	position: string;
	location: string;
	type: string | null;
	durationLabel: string | null;
	startLabel: string | null;
	endLabel: string | null;
	description: string | null;
	isCurrent: boolean;
	sortOrder: number;
	achievements: WorkExperienceAchievement[];
	technologies: WorkExperienceTechnology[];
};

export interface WorkExperienceMutationResult {
	success: true;
	message: string;
}
