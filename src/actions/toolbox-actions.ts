"use server";

import { put } from "@vercel/blob";
import prisma from "@/lib/prisma";
import {
	type ToolboxCategoryServerInput,
	ToolboxCategoryServerSchema,
	type ToolboxFormInput,
	ToolboxFormSchema,
} from "@/schema/toolbox-schema";
import type {
	ToolboxCategoriesResponse,
	ToolboxCategoryDTO,
} from "@/types/toolbox";
import type { ActionValidationResult } from "@/utils/validation";

async function getRootProfileId(): Promise<string> {
	const profile = await prisma.profile.findFirst({ select: { id: true } });
	if (!profile) {
		throw new Error("Root profile not found. Create user info first.");
	}
	return profile.id;
}

async function uploadToolboxIcon(
	file: File | undefined,
): Promise<string | undefined> {
	if (!file || file.size === 0) return undefined;

	const blob = await put(`toolbox-icons/${Date.now()}-${file.name}`, file, {
		access: "public",
	});
	return blob.url;
}

function buildServerCategories(
	formData: ToolboxFormInput,
): ActionValidationResult<ToolboxCategoryServerInput[]> {
	const clientParsed = ToolboxFormSchema.safeParse(formData);
	if (!clientParsed.success) {
		const message = clientParsed.error.issues
			.map((issue) => issue.message)
			.join(", ");
		return {
			success: false,
			type: "validation",
			message,
			fieldErrors: {},
			data: [],
		};
	}

	return { success: true, data: [] };
}

export async function getToolboxCategories(): Promise<
	ActionValidationResult<ToolboxCategoriesResponse>
> {
	try {
		const profileId = await getRootProfileId();
		const categories = await prisma.toolboxCategory.findMany({
			where: { profileId },
			orderBy: { sortOrder: "asc" },
		});

		const mapped: ToolboxCategoryDTO[] = categories.map((cat) => {
			const itemsJson = (cat.items ?? []) as unknown;
			let items: ToolboxCategoryDTO["items"] = [];
			if (Array.isArray(itemsJson)) {
				items = itemsJson
					.map((item) => {
						if (!item || typeof item !== "object") return null;
						const anyItem = item as {
							title?: unknown;
							icon?: unknown;
							color?: unknown;
						};
						const title =
							typeof anyItem.title === "string" ? anyItem.title : undefined;
						const icon =
							typeof anyItem.icon === "string" ? anyItem.icon : undefined;
						const color =
							typeof anyItem.color === "string" ? anyItem.color : "#22c55e";
						if (!title) return null;
						return { title, icon, color };
					})
					.filter((i): i is ToolboxCategoryDTO["items"][number] => i !== null);
			}

			return {
				id: cat.id,
				title: cat.title,
				color: cat.color ?? "emerald",
				items,
				isPublic: cat.isPublic,
				sortOrder: cat.sortOrder,
			};
		});

		return { success: true, data: mapped };
	} catch (err) {
		const message =
			err instanceof Error ? err.message : "Failed to fetch toolbox categories";
		return {
			success: false,
			type: "server-error",
			message,
			data: [],
			error: { type: "unknown", code: "TOOLBOX_FETCH_FAILED" },
		};
	}
}

export async function updateToolboxCategories(
	formData: ToolboxFormInput,
	existing: ToolboxCategoriesResponse,
): Promise<ActionValidationResult<{ success: true; message: string }>> {
	try {
		const clientParsed = ToolboxFormSchema.safeParse(formData);
		if (!clientParsed.success) {
			const message = clientParsed.error.issues
				.map((issue) => issue.message)
				.join(", ");
			return {
				success: false,
				type: "validation",
				message,
				fieldErrors: {},
				data: [],
			};
		}

		const validated = clientParsed.data;
		const serverCategories: ToolboxCategoryServerInput[] = [];

		validated.categories.forEach((category, categoryIndex) => {
			const originalCategory = existing[categoryIndex];
			const serverItems: ToolboxCategoryServerInput["items"] = [];

			category.items.forEach((item, itemIndex) => {
				const originalItem = originalCategory?.items[itemIndex];
				serverItems.push({
					title: item.title,
					color: item.color,
					icon: originalItem?.icon,
				});
			});

			const serverPayload = {
				title: category.title,
				color: category.color,
				sortOrder: parseInt(category.sortOrder, 10) || 0,
				items: serverItems,
			};

			const serverParsed = ToolboxCategoryServerSchema.safeParse(serverPayload);
			if (!serverParsed.success) {
				const message = serverParsed.error.issues
					.map((issue) => issue.message)
					.join(", ");
				throw new Error(message);
			}

			serverCategories.push(serverParsed.data);
		});

		const profileId = await getRootProfileId();

		await prisma.$transaction(async (tx) => {
			await tx.toolboxCategory.deleteMany({ where: { profileId } });
			for (const cat of serverCategories) {
				await tx.toolboxCategory.create({
					data: {
						profileId,
						title: cat.title,
						color: cat.color,
						sortOrder: cat.sortOrder,
						items: cat.items,
						isPublic: true,
					},
				});
			}
		});

		return {
			success: true,
			data: {
				success: true,
				message: "Toolbox categories updated successfully",
			},
		};
	} catch (err) {
		const message =
			err instanceof Error
				? err.message
				: "Failed to update toolbox categories";
		return {
			success: false,
			type: "server-error",
			message,
			data: [],
			error: { type: "unknown", code: "TOOLBOX_UPDATE_FAILED" },
		};
	}
}

export async function createToolboxCategories(
	formData: ToolboxFormInput,
): Promise<ActionValidationResult<{ success: true; message: string }>> {
	try {
		const clientParsed = ToolboxFormSchema.safeParse(formData);
		if (!clientParsed.success) {
			const message = clientParsed.error.issues
				.map((issue) => issue.message)
				.join(", ");
			return {
				success: false,
				type: "validation",
				message,
				fieldErrors: {},
				data: [],
			};
		}

		const validated = clientParsed.data;

		const serverCategories: ToolboxCategoryServerInput[] = [];

		for (const category of validated.categories) {
			const serverItems = [] as ToolboxCategoryServerInput["items"];

			for (const item of category.items) {
				const iconUrl = await uploadToolboxIcon(item.icon);
				serverItems.push({
					title: item.title,
					icon: iconUrl,
					color: item.color,
				});
			}

			const serverPayload = {
				title: category.title,
				color: category.color,
				sortOrder: parseInt(category.sortOrder, 10) || 0,
				items: serverItems,
			};

			const serverParsed = ToolboxCategoryServerSchema.safeParse(serverPayload);
			if (!serverParsed.success) {
				const message = serverParsed.error.issues
					.map((issue) => issue.message)
					.join(", ");
				return {
					success: false,
					type: "validation",
					message,
					fieldErrors: {},
					data: [],
				};
			}

			serverCategories.push(serverParsed.data);
		}

		// const profileId = await getRootProfileId();

		await prisma.$transaction(async (tx) => {
			// await tx.toolboxCategory.deleteMany({ where: { profileId } });
			for (const cat of serverCategories) {
				await tx.toolboxCategory.create({
					data: {
						// profileId,
						title: cat.title,
						color: cat.color,
						sortOrder: cat.sortOrder,
						items: cat.items,
						isPublic: true,
					},
				});
			}
		});

		return {
			success: true,
			data: {
				success: true,
				message: "Toolbox categories created successfully",
			},
		};
	} catch (err) {
		const message =
			err instanceof Error
				? err.message
				: "Failed to create toolbox categories";
		return {
			success: false,
			type: "server-error",
			message,
			data: [],
			error: { type: "unknown", code: "TOOLBOX_CREATE_FAILED" },
		};
	}
}
