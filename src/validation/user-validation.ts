import {
	UserInfoCreateSchema,
	UserInfoDeleteSchema,
	UserInfoUpdateSchema,
} from "@/schema/user-info-form-schema";

import { BaseValidation } from "./base-validation";

class UserValidation extends BaseValidation<typeof UserInfoCreateSchema> {
	protected readonly schema = UserInfoCreateSchema;

	constructor() {
		super("UserValidation");
	}

	validateCreate(data: unknown) {
		return this.validateWithSchema("create", UserInfoCreateSchema, data);
	}

	validateUpdate(data: unknown) {
		return this.validateWithSchema("update", UserInfoUpdateSchema, data);
	}

	validateDelete(data: unknown) {
		return this.validateWithSchema("delete", UserInfoDeleteSchema, data);
	}
}

export const userValidation = new UserValidation();
