"use server";

import type { ProfileCreateInput } from "@/generated/models/Profile";
import prisma from "@/lib/prisma";
import {
	UserInfoDeleteSchema,
	UserInfoUpdateSchema,
} from "@/schema/user-info-form-schema";
import { userService } from "@/services/user-service";
import { safeServerAction } from "@/utils/validation";
import { userValidation } from "@/validation/user-validation";

// export const CreateUserInfo = async (data: unknown) =>
// 	safeServerAction(UserInfoFormSchema, data, async (validatedData) => {
// 		const slug =
// 			`${validatedData.firstName}-${validatedData.lastName}-${validatedData.phone.slice(-4)}`.toLowerCase();

// 		await prisma.profile.create({
// 			data: {
// 				...validatedData,
// 				slug,
// 			},
// 		});

// 		return {
// 			success: true,
// 			message: "User info submitted successfully",
// 		};
// 	});
export const CreateUserInfo = async (data: ProfileCreateInput) => {
	const validationResults = userValidation.validateCreate(data);

	if (!validationResults.success) return validationResults.error;

	const serviceResult = await userService.create(validationResults.data);

	console.log(serviceResult);
	// const validatedData = validationResults.data;
	// const slug =
	// 	`${validatedData.firstName}-${validatedData.lastName}-${validatedData.phone.slice(-4)}`.toLowerCase();

	// try {
	// 	await prisma.profile.create({
	// 		data: {
	// 			...validatedData,
	// 			slug,
	// 		},
	// 	});

	// 	return {
	// 		success: true,
	// 		message: "User info submitted successfully",
	// 		data: { slug },
	// 	};
	// } catch (error) {
	// 	console.error("Failed to create user info:", error);
	// 	return {
	// 		success: false,
	// 		type: "server-error",
	// 		message: "Failed to create user info",
	// 		error: { type: "database" },
	// 		data: { message: "Failed to create user info" },
	// 	};
	// }
};

export const updateUserInfoForm = async (data: unknown) =>
	safeServerAction(UserInfoUpdateSchema, data, async (validatedData) => {
		const { id, ...updateData } = validatedData;

		// Generate new slug if name or phone is being updated
		let slug: string | undefined;
		if (updateData.firstName && updateData.lastName && updateData.phone) {
			slug =
				`${updateData.firstName}-${updateData.lastName}-${updateData.phone.slice(-4)}`.toLowerCase();
		}

		await prisma.profile.update({
			where: { id },
			data: {
				...updateData,
				...(slug && { slug }),
			},
		});

		return {
			success: true,
			message: "User info updated successfully",
		};
	});

export const getUserInfo = async () => {
	try {
		const profile = await prisma.profile.findFirst({
			select: {
				id: true,
				firstName: true,
				lastName: true,
				email: true,
				title: true,
				bio: true,
				phone: true,
				locationLabel: true,
				locationLink: true,
				availability: true,
			},
		});

		return {
			success: true,
			data: profile,
		};
	} catch (error) {
		console.error("Failed to fetch user info:", error);
		return {
			success: false,
			message: "Failed to fetch user info",
		};
	}
};

export const deleteUserInfo = async (data: unknown) =>
	safeServerAction(UserInfoDeleteSchema, data, async () => {
		safeServerAction(UserInfoDeleteSchema, null, async (_) => {
			// Placeholder: delete logic not implemented yet
			return {
				success: false,
				message: "Delete functionality is not implemented yet",
			};
		});
	});
