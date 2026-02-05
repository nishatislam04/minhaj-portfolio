"use server";

import type { ProfileCreateInput } from "@/generated/models/Profile";
import { UserInfoDeleteSchema } from "@/schema/user-info-form-schema";
import { userService } from "@/services/user-service";
import { safeServerAction } from "@/utils/validation";
import { userValidation } from "@/validation/user-validation";

export const CreateUserInfo = async (data: ProfileCreateInput) => {
	const validationResults = userValidation.validateCreate(data);

	if (!validationResults.success) return validationResults.error;

	const serviceResult = await userService.create(validationResults.data);

	return serviceResult;
};

export const updateUserInfoForm = async (data: unknown) => {
	const validationResults = userValidation.validateUpdate(data);

	if (!validationResults.success) return validationResults.error;

	const serviceResult = await userService.update(validationResults.data);
	return serviceResult;
};

export const getUserInfo = async () => {
	const data = await userService.findFirstProfile();
	return {
		success: data !== null,
		data: data ?? null,
	};
};

export const deleteUserInfo = async (data: unknown) =>
	safeServerAction(UserInfoDeleteSchema, data, async () => {
		// TODO: Implement delete logic
		return {
			success: false,
			message: "Delete functionality is not implemented yet",
		};
	});
