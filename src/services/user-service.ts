import type { z } from "zod";
import { userRepository } from "@/repository/user-repository";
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

	public async create(
		data: CreateUserPayload,
	): Promise<AdminFormActionResult<CreateUserResult>> {
		return this.execute<CreateUserPayload, CreateUserResult>(
			data,
			async (payload) => {
				const slug = this.generateSlug(payload);
				const profile = await userRepository.createProfile({
					...payload,
					slug,
				});

				return {
					id: profile.id,
					slug: profile.slug ?? slug,
				};
			},
			{
				activity: "create",
				successMessage: "User created successfully",
				errorMessage: "Failed to create user",
			},
		);
	}

	public async update(
		data: UpdateUserPayload,
	): Promise<AdminFormActionResult<UpdateUserResult>> {
		return this.execute<UpdateUserPayload, UpdateUserResult>(
			data,
			async (payload) => {
				const { id, ...updateData } = payload;
				let slug: string | undefined;
				if (updateData.firstName && updateData.lastName && updateData.phone) {
					slug = this.generateSlug(payload);
				}
				await userRepository.updateProfile(id, {
					...updateData,
					...(slug && { slug }),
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

	public async delete(
		data: DeleteUserPayload,
	): Promise<AdminFormActionResult<DeleteUserResult>> {
		return this.execute<DeleteUserPayload, DeleteUserResult>(
			data,
			async ({ id }) => {
				const deleted = await userRepository.deleteProfile(id);
				return { id: deleted.id };
			},
			{
				activity: "delete",
				successMessage: "User deleted successfully",
				errorMessage: "Failed to delete user",
			},
		);
	}

	public async findFirstProfile() {
		return await userRepository.findFirstProfile();
	}

	private generateSlug(payload: CreateUserPayload | UpdateUserPayload): string {
		return `${payload.firstName}-${payload.lastName}-${payload?.phone?.slice(-4)}`.toLowerCase();
	}
}

export const userService = new UserService();
