import { z } from "zod";
import { workExperiencesRepository } from "@/repository/work-experiences";
import {
	type WorkExperienceFormSchema,
	type WorkExperienceServerBaseSchema,
	WorkExperienceTechnologySchema,
} from "@/schema/work-experience-schema";
import type { AdminFormActionResult } from "@/types/admin-form";
import type {
	WorkExperienceDTO,
	WorkExperienceMutationResult,
} from "@/types/work-experiences";
import { uploadPublicFile } from "@/utils/file-upload";

import { BaseService } from "./base-service";

type WorkExperienceFormPayload = z.output<typeof WorkExperienceFormSchema>;
type WorkExperienceServerPayload = z.output<
	typeof WorkExperienceServerBaseSchema
>;

class WorkExperiencesService extends BaseService {
	constructor() {
		super("WorkExperiencesService");
	}

	private async buildServerPayload(
		payload: WorkExperienceFormPayload,
	): Promise<WorkExperienceServerPayload> {
		const technologies = [] as WorkExperienceServerPayload["technologies"];
		for (const tech of payload.technologies) {
			const uploadedUrl = await uploadPublicFile(
				"work-experience-tech",
				tech.icon,
			);
			const iconUrl = uploadedUrl ?? tech.existingIconUrl;
			technologies.push({
				label: tech.label,
				iconUrl: iconUrl ?? undefined,
			});
		}

		const serverPayload: WorkExperienceServerPayload = {
			company: payload.company,
			position: payload.position,
			location: payload.location,
			type: payload.type,
			durationLabel: payload.durationLabel,
			startLabel: payload.startLabel,
			endLabel: payload.endLabel,
			description: payload.description,
			isCurrent: payload.isCurrent,
			sortOrder: parseInt(payload.sortOrder, 10) || 0,
			achievements: payload.achievements.map((a) => ({ value: a.value })),
			technologies,
		};

		return serverPayload;
	}

	public async create(
		data: WorkExperienceFormPayload,
	): Promise<AdminFormActionResult<WorkExperienceMutationResult>> {
		return this.execute<
			WorkExperienceFormPayload,
			WorkExperienceMutationResult
		>(
			data,
			async (payload) => {
				const profileId = await workExperiencesRepository.findRootProfileId();
				const serverPayload = await this.buildServerPayload(payload);

				await workExperiencesRepository.createForProfile({
					profileId,
					...serverPayload,
				});

				return {
					success: true,
					message: "Work experience created successfully",
				};
			},
			{
				activity: "create",
				successMessage: "Work experience created successfully",
				errorMessage: "Failed to create work experience",
			},
		);
	}

	public async update(
		id: string,
		data: WorkExperienceFormPayload,
	): Promise<AdminFormActionResult<WorkExperienceMutationResult>> {
		return this.execute<
			WorkExperienceFormPayload & { id: string },
			WorkExperienceMutationResult
		>(
			{ ...data, id },
			async (payload) => {
				const serverPayload = await this.buildServerPayload(payload);

				await workExperiencesRepository.updateById(payload.id, serverPayload);

				return {
					success: true,
					message: "Work experience updated successfully",
				};
			},
			{
				activity: "update",
				successMessage: "Work experience updated successfully",
				errorMessage: "Failed to update work experience",
			},
		);
	}

	public async delete(
		id: string,
	): Promise<AdminFormActionResult<WorkExperienceMutationResult>> {
		return this.execute<{ id: string }, WorkExperienceMutationResult>(
			{ id },
			async (payload) => {
				await workExperiencesRepository.deleteById(payload.id);
				return {
					success: true,
					message: "Work experience deleted successfully",
				};
			},
			{
				activity: "delete",
				successMessage: "Work experience deleted successfully",
				errorMessage: "Failed to delete work experience",
			},
		);
	}

	public async getAll(): Promise<AdminFormActionResult<WorkExperienceDTO[]>> {
		return this.execute<null, WorkExperienceDTO[]>(
			null,
			async () => {
				const profileId = await workExperiencesRepository.findRootProfileId();
				const experiences =
					await workExperiencesRepository.findAllForProfileOrdered(profileId);

				const LegacyOrObjectArraySchema = z.array(
					z.union([z.string().min(1), WorkExperienceTechnologySchema]),
				);

				const normalizeTechnologies = (
					json: unknown,
				): WorkExperienceDTO["technologies"] => {
					const parsed = LegacyOrObjectArraySchema.safeParse(json ?? []);
					if (!parsed.success) return [];
					return parsed.data.map((item) =>
						typeof item === "string" ? { label: item } : item,
					);
				};

				return experiences.map((exp) => ({
					id: exp.id,
					company: exp.company,
					position: exp.position,
					location: exp.location,
					type: exp.type,
					durationLabel: exp.durationLabel,
					startLabel: exp.startLabel,
					endLabel: exp.endLabel,
					description: exp.description,
					isCurrent: exp.isCurrent,
					sortOrder: exp.sortOrder,
					achievements: exp.achievements as WorkExperienceDTO["achievements"],
					technologies: normalizeTechnologies(exp.technologies),
				}));
			},
			{
				activity: "getAll",
				successMessage: "Work experiences fetched successfully",
				errorMessage: "Failed to fetch work experiences",
			},
		);
	}
}

export const workExperiencesService = new WorkExperiencesService();
