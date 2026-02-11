import { SocialLinksFormSchema } from "@/schema/social-links-schema";

import { BaseValidation } from "./base-validation";

class SocialLinksValidation extends BaseValidation<
	typeof SocialLinksFormSchema
> {
	protected readonly schema = SocialLinksFormSchema;

	constructor() {
		super("SocialLinksValidation");
	}

	validateCreate(data: unknown) {
		return this.validateWithSchema("create", SocialLinksFormSchema, data);
	}

	validateUpdate(data: unknown) {
		return this.validateWithSchema("update", SocialLinksFormSchema, data);
	}
}

export const socialLinksValidation = new SocialLinksValidation();
