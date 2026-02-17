import { EducationFormSchema } from "@/schema/education-schema";

import { BaseValidation } from "./base-validation";

class EducationValidation extends BaseValidation<typeof EducationFormSchema> {
	protected readonly schema = EducationFormSchema;

	constructor() {
		super("EducationValidation");
	}

	validateCreate(data: unknown) {
		return this.validateWithSchema("create", EducationFormSchema, data);
	}

	validateUpdate(data: unknown) {
		return this.validateWithSchema("update", EducationFormSchema, data);
	}
}

export const educationValidation = new EducationValidation();