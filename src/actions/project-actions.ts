"use server";

import prisma from "@/lib/prisma";
import type { ProjectFormInput } from "@/schema/project-schema";
import { ProjectFormSchema } from "@/schema/project-schema";
import type { Project } from "@/types/project";
import type { ActionValidationResult } from "@/utils/validation";

export type ProjectAdminDTO = {
	id: string;
	slug: string;
	title: string;
	company: string | null;
	year: string | null;
	status: string | null;
	category: string | null;
	featured: boolean;
	priority: number;
	sortOrder: number;
	isPrivate: boolean | null;
	isComingSoon: boolean | null;
	createdAt: Date;
	updatedAt: Date;
};

export type ProjectDetailDTO = Project & {
	dbId: string;
	isPrivate: boolean | null;
	isComingSoon: boolean | null;
	priority: number;
	sortOrder: number;
	createdAt: Date;
	updatedAt: Date;
};

export type ProjectMutationResult = {
	success: true;
	message: string;
	projectId?: string;
};

async function getRootProfileId(): Promise<string> {
	const profile = await prisma.profile.findFirst({ select: { id: true } });
	if (!profile) {
		throw new Error("Root profile not found. Create user info first.");
	}
	return profile.id;
}

function slugify(raw: string): string {
	return raw
		.toLowerCase()
		.trim()
		.replace(/[^a-z0-9]+/g, "-")
		.replace(/^-+|-+$/g, "");
}

function normalizeText(value: string | null | undefined): string | null {
	if (value == null) return null;
	const trimmed = value.trim();
	return trimmed.length === 0 ? null : trimmed;
}

function normalizeNumber(value: string | undefined, fallback = 0): number {
	if (!value) return fallback;
	const parsed = Number.parseInt(value, 10);
	if (Number.isNaN(parsed)) return fallback;
	return parsed;
}

/**
 * List projects for the admin table view.
 */
export async function getAdminProjects(): Promise<
	ActionValidationResult<ProjectAdminDTO[]>
> {
	try {
		const profileId = await getRootProfileId();

		const projects = await prisma.portfolioProject.findMany({
			where: { profileId },
			orderBy: [
				{ sortOrder: "asc" },
				{ priority: "desc" },
				{ createdAt: "desc" },
			],
		});

		const data: ProjectAdminDTO[] = projects.map((project) => ({
			id: project.id,
			slug: project.slug,
			title: project.title,
			company: project.company ?? null,
			year: project.year ?? null,
			status: project.status ?? null,
			category: project.category ?? null,
			featured: project.featured,
			priority: project.priority,
			sortOrder: project.sortOrder,
			isPrivate: project.isPrivate ?? null,
			isComingSoon: project.isComingSoon ?? null,
			createdAt: project.createdAt,
			updatedAt: project.updatedAt,
		}));

		return { success: true, data };
	} catch (error) {
		const message =
			error instanceof Error
				? error.message
				: "Failed to fetch projects. Please try again later.";
		return {
			success: false,
			type: "server-error",
			message,
			data: [],
			error: { type: "unknown", code: "PROJECTS_FETCH_FAILED" },
		};
	}
}

/**
 * Create a new project from admin form input.
 */
export async function createProject(
	formData: ProjectFormInput,
): Promise<ActionValidationResult<ProjectMutationResult>> {
	try {
		const parsed = ProjectFormSchema.safeParse(formData);
		if (!parsed.success) {
			const message = parsed.error.issues
				.map((issue) => issue.message)
				.join(", ");
			return {
				success: false,
				type: "validation",
				message,
				fieldErrors: {},
				// For validation failures we do not have a meaningful mutation payload yet.
				// Cast to satisfy the generic ActionValidationResult<ProjectMutationResult> type.
				data: [] as unknown as ProjectMutationResult,
			};
		}

		const validated = parsed.data;
		const profileId = await getRootProfileId();

		const finalSlug =
			validated.slug && validated.slug.trim().length > 0
				? validated.slug.trim()
				: slugify(validated.title);

		const created = await prisma.portfolioProject.create({
			data: {
				profileId,
				slug: finalSlug,
				title: validated.title.trim(),
				company: normalizeText(validated.company ?? null),
				year: normalizeText(validated.year ?? null),
				status: validated.status ?? null,
				category: normalizeText(validated.category ?? null),
				shortDescription: normalizeText(validated.shortDescription ?? null),
				fullDescription: normalizeText(validated.fullDescription ?? null),
				featured: validated.featured,
				priority: normalizeNumber(validated.priority, 0),
				sortOrder: normalizeNumber(validated.sortOrder, 0),
				isPrivate: validated.isPrivate,
				isComingSoon: validated.isComingSoon,
				isPublic: !validated.isPrivate,
			},
		});

		return {
			success: true,
			data: {
				success: true,
				message: "Project created successfully",
				projectId: created.id,
			},
		};
	} catch (error) {
		const message =
			error instanceof Error
				? error.message
				: "Failed to create project. Please try again later.";
		return {
			success: false,
			type: "server-error",
			message,
			data: [],
			error: { type: "unknown", code: "PROJECT_CREATE_FAILED" },
		};
	}
}

function parseJsonField<T>(value: unknown): T | null {
	try {
		if (value == null) return null;
		if (typeof value === "string") {
			return JSON.parse(value) as T;
		}
		if (typeof value === "object") {
			return value as T;
		}
		return null;
	} catch {
		return null;
	}
}

/**
 * Fetch a single project with rich details for the view and edit pages.
 */
export async function getAdminProjectById(
	id: string,
): Promise<ActionValidationResult<ProjectDetailDTO>> {
	try {
		const profileId = await getRootProfileId();

		const project = await prisma.portfolioProject.findFirst({
			where: { id, profileId },
		});

		if (!project) {
			return {
				success: false,
				type: "server-error",
				message: "Project not found",
				data: [],
				error: { type: "not-found", code: "PROJECT_NOT_FOUND", status: 404 },
			};
		}

		const detail: ProjectDetailDTO = {
			// Map DB fields into the public Project shape + admin metadata.
			id: project.slug,
			slug: project.slug,
			title: project.title,
			company: project.company ?? undefined,
			year: project.year ?? "",
			status: project.status ?? "",
			category: project.category ?? undefined,
			tags: (parseJsonField<string[]>(project.tags) ?? []) as string[],
			featured: project.featured,
			shortDescription: project.shortDescription ?? undefined,
			fullDescription: project.fullDescription ?? undefined,
			keyFeatures: parseJsonField<string[]>(project.keyFeatures) ?? undefined,
			results: parseJsonField<Project["results"]>(project.results) ?? undefined,
			coverImage:
				parseJsonField<Project["coverImage"]>(project.coverImage) ?? undefined,
			images: parseJsonField<Project["images"]>(project.images) ?? undefined,
			technologies:
				parseJsonField<Project["technologies"]>(project.technologies) ??
				undefined,
			architecture:
				parseJsonField<Project["architecture"]>(project.architecture) ??
				undefined,
			challenges:
				parseJsonField<Project["challenges"]>(project.challenges) ?? undefined,
			solutions:
				parseJsonField<Project["solutions"]>(project.solutions) ?? undefined,
			links: parseJsonField<Project["links"]>(project.links) ?? undefined,
			hasLiveDemo: undefined, // intentionally omitted from admin forms
			isComingSoon: project.isComingSoon ?? null,
			isPrivate: project.isPrivate ?? null,
			videoUrl: undefined,
			dbId: project.id,
			priority: project.priority,
			sortOrder: project.sortOrder,
			createdAt: project.createdAt,
			updatedAt: project.updatedAt,
		};

		return { success: true, data: detail };
	} catch (error) {
		const message =
			error instanceof Error
				? error.message
				: "Failed to fetch project. Please try again later.";
		return {
			success: false,
			type: "server-error",
			message,
			data: [],
			error: { type: "unknown", code: "PROJECT_FETCH_FAILED" },
		};
	}
}

/**
 * Update an existing project from admin form input.
 */
export async function updateProject(
	projectId: string,
	formData: ProjectFormInput,
): Promise<ActionValidationResult<ProjectMutationResult>> {
	try {
		const parsed = ProjectFormSchema.safeParse(formData);
		if (!parsed.success) {
			const message = parsed.error.issues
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

		const validated = parsed.data;
		const profileId = await getRootProfileId();

		const existing = await prisma.portfolioProject.findFirst({
			where: { id: projectId, profileId },
			select: { id: true, slug: true },
		});

		if (!existing) {
			return {
				success: false,
				type: "server-error",
				message: "Project not found",
				data: [],
				error: { type: "not-found", code: "PROJECT_NOT_FOUND", status: 404 },
			};
		}

		const finalSlug =
			validated.slug && validated.slug.trim().length > 0
				? validated.slug.trim()
				: existing.slug;

		await prisma.portfolioProject.update({
			where: { id: existing.id },
			data: {
				slug: finalSlug,
				title: validated.title.trim(),
				company: normalizeText(validated.company ?? null),
				year: normalizeText(validated.year ?? null),
				status: validated.status ?? null,
				category: normalizeText(validated.category ?? null),
				shortDescription: normalizeText(validated.shortDescription ?? null),
				fullDescription: normalizeText(validated.fullDescription ?? null),
				featured: validated.featured,
				priority: normalizeNumber(validated.priority, 0),
				sortOrder: normalizeNumber(validated.sortOrder, 0),
				isPrivate: validated.isPrivate,
				isComingSoon: validated.isComingSoon,
				isPublic: !validated.isPrivate,
			},
		});

		return {
			success: true,
			data: {
				success: true,
				message: "Project updated successfully",
				projectId: existing.id,
			},
		};
	} catch (error) {
		const message =
			error instanceof Error
				? error.message
				: "Failed to update project. Please try again later.";
		return {
			success: false,
			type: "server-error",
			message,
			data: [],
			error: { type: "unknown", code: "PROJECT_UPDATE_FAILED" },
		};
	}
}

/**
 * Delete a project from the admin edit page.
 */
export async function deleteProject(
	projectId: string,
): Promise<ActionValidationResult<ProjectMutationResult>> {
	try {
		const profileId = await getRootProfileId();

		const existing = await prisma.portfolioProject.findFirst({
			where: { id: projectId, profileId },
			select: { id: true },
		});

		if (!existing) {
			return {
				success: false,
				type: "server-error",
				message: "Project not found",
				data: [],
				error: { type: "not-found", code: "PROJECT_NOT_FOUND", status: 404 },
			};
		}

		await prisma.portfolioProject.delete({ where: { id: existing.id } });

		return {
			success: true,
			data: {
				success: true,
				message: "Project deleted successfully",
				projectId: existing.id,
			},
		};
	} catch (error) {
		const message =
			error instanceof Error
				? error.message
				: "Failed to delete project. Please try again later.";
		return {
			success: false,
			type: "server-error",
			message,
			data: [],
			error: { type: "unknown", code: "PROJECT_DELETE_FAILED" },
		};
	}
}
