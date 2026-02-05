import type { z } from "zod";
import prisma from "@/lib/prisma";
import type {
	UserInfoCreateSchema,
	UserInfoDeleteSchema,
	UserInfoUpdateSchema,
} from "@/schema/user-info-form-schema";
import type { AdminFormActionResult } from "@/types/admin-form";

import { BaseService } from "./base-service";

type CreateUserPayload = z.output<typeof UserInfoCreateSchema>;
type UpdateUserPayload = z.output<typeof UserInfoUpdateSchema>;
type DeleteUserPayload = z.output<typeof UserInfoDeleteSchema>;

interface CreateUserResult {
	id: string;
	slug: string;
}

interface UpdateUserResult {
	id: string;
	slug?: string;
}

interface DeleteUserResult {
	id: string;
}

class UserService extends BaseService {
	constructor() {
		super("UserService");
	}

	async create(
		data: CreateUserPayload,
	): Promise<AdminFormActionResult<CreateUserResult>> {
		return this.execute<CreateUserPayload, CreateUserResult>(
			data,
			async (payload) => {
				const slug = this.generateSlug(payload);
				const profile = await prisma.profile.create({
					data: {
						...payload,
						slug,
					},
					select: { id: true },
				});

				return {
					id: profile.id,
					slug,
				};
			},
			{
				activity: "create",
				successMessage: "User created successfully",
				errorMessage: "Failed to create user",
			},
		);
	}

	async update(
		data: UpdateUserPayload,
	): Promise<AdminFormActionResult<UpdateUserResult>> {
		return this.execute<UpdateUserPayload, UpdateUserResult>(
			data,
			async (payload) => {
				const { id, ...updateData } = payload;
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
					id,
					slug,
				};
			},
			{
				activity: "update",
				successMessage: "User updated successfully",
				errorMessage: "Failed to update user",
			},
		);
	}

	async delete(
		data: DeleteUserPayload,
	): Promise<AdminFormActionResult<DeleteUserResult>> {
		return this.execute<DeleteUserPayload, DeleteUserResult>(
			data,
			async ({ id }) => {
				await prisma.profile.delete({ where: { id } });
				return { id };
			},
			{
				activity: "delete",
				successMessage: "User deleted successfully",
				errorMessage: "Failed to delete user",
			},
		);
	}

	private generateSlug(payload: CreateUserPayload): string {
		return `${payload.firstName}-${payload.lastName}-${payload.phone.slice(-4)}`.toLowerCase();
	}
}

export const userService = new UserService();
