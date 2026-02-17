"use server";

// import { cacheLife, cacheTag, revalidateTag, updateTag } from "next/cache";

import type { EducationFormInput } from "@/schema/education-schema";
import { educationService } from "@/services/education";
import type { AdminFormActionResult } from "@/types/admin-form";
import type { EducationDTO, EducationMutationResult } from "@/types/education";
import { educationValidation } from "@/validation/education";

export const getEducation = async (): Promise<
	AdminFormActionResult<EducationDTO[] | []>
> => {
	const result = await educationService.get();
	return result as AdminFormActionResult<EducationDTO[] | []>;
};

export const createEducation = async (
	formData: EducationFormInput,
): Promise<AdminFormActionResult<EducationMutationResult>> => {
	const validationResults = educationValidation.validateCreate(formData);

	if (!validationResults.success) return validationResults.error;

	const serviceResult = await educationService.create(validationResults.data);

	return serviceResult as AdminFormActionResult<EducationMutationResult>;
};

export const updateEducation = async (
	id: string,
	formData: EducationFormInput,
): Promise<AdminFormActionResult<EducationMutationResult>> => {
	const validationResults = educationValidation.validateUpdate(formData);

	if (!validationResults.success) return validationResults.error;

	const serviceResult = await educationService.update(
		id,
		validationResults.data,
	);

	return serviceResult as AdminFormActionResult<EducationMutationResult>;
};
