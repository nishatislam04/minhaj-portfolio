export type EducationDTO = {
	id: string;
	institution: string | null;
	degree: string | null;
	durationLabel: string | null;
	startDate: string | null;
	endDate: string | null;
	gpa: string | null;
	description: string | null;
	highlights: { value: string }[];
	sortOrder: number;
};

export type EducationEntry = EducationDTO;

export interface EducationEditFormProps {
	education: EducationDTO[];
}

export interface EducationMutationResult {
	success: true;
	message: string;
}
