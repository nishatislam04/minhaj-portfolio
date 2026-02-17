"use server";

// import { cacheLife, cacheTag, revalidateTag, updateTag } from "next/cache";
import type { WorkExperienceFormInput } from "@/schema/work-experience-schema";
import { workExperiencesService } from "@/services/work-experiences";
import type { AdminFormActionResult } from "@/types/admin-form";
import type { WorkExperienceMutationResult } from "@/types/work-experiences";
import { workExperiencesValidation } from "@/validation/work-experiences";

export const getWorkExperiences = async () => {
	return await workExperiencesService.getAll();
};

export const createWorkExperience = async (
	formData: WorkExperienceFormInput,
): Promise<AdminFormActionResult<WorkExperienceMutationResult>> => {
	const validationResults = workExperiencesValidation.validateCreate(formData);

	if (!validationResults.success) return validationResults.error;

	const serviceResult = await workExperiencesService.create(
		validationResults.data,
	);

	return serviceResult as AdminFormActionResult<WorkExperienceMutationResult>;
};

export const updateWorkExperience = async (
	id: string,
	formData: WorkExperienceFormInput,
): Promise<AdminFormActionResult<WorkExperienceMutationResult>> => {
	const validationResults = workExperiencesValidation.validateUpdate(formData);

	if (!validationResults.success) return validationResults.error;

	const serviceResult = await workExperiencesService.update(
		id,
		validationResults.data,
	);

	return serviceResult as AdminFormActionResult<WorkExperienceMutationResult>;
};

export const deleteWorkExperience = async (
	id: string,
): Promise<AdminFormActionResult<WorkExperienceMutationResult>> => {
	const serviceResult = await workExperiencesService.delete(id);
	return serviceResult as AdminFormActionResult<WorkExperienceMutationResult>;
};
