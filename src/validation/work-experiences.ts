import { WorkExperienceFormSchema } from "@/schema/work-experience-schema";

import { BaseValidation } from "./base-validation";

class WorkExperiencesValidation extends BaseValidation<
	typeof WorkExperienceFormSchema
> {
	protected readonly schema = WorkExperienceFormSchema;

	constructor() {
		super("WorkExperiencesValidation");
	}

	validateCreate(data: unknown) {
		return this.validateWithSchema("create", WorkExperienceFormSchema, data);
	}

	validateUpdate(data: unknown) {
		return this.validateWithSchema("update", WorkExperienceFormSchema, data);
	}
}

export const workExperiencesValidation = new WorkExperiencesValidation();
