import type { z } from "zod";

import { educationRepository } from "@/repository/education";
import type {
	EducationFormSchema,
	EducationServerSchema,
} from "@/schema/education-schema";
import type { AdminFormActionResult } from "@/types/admin-form";
import type { EducationDTO, EducationMutationResult } from "@/types/education";

import { BaseService } from "./base-service";

type EducationFormPayload = z.output<typeof EducationFormSchema>;
type EducationServerPayload = z.output<typeof EducationServerSchema>;

class EducationService extends BaseService {
	constructor() {
		super("EducationService");
	}

	private normalizeHighlights(json: unknown): EducationDTO["highlights"] {
		if (!json) return [];
		if (!Array.isArray(json)) return [];
		return json
			.map((item) => {
				if (typeof item === "string") {
					return { value: item };
				}
				if (item && typeof item === "object" && "value" in item) {
					const value = (item as { value: unknown }).value;
					return typeof value === "string" ? { value } : null;
				}
				return null;
			})
			.filter(
				(item): item is { value: string } =>
					!!item && item.value.trim().length > 0,
			);
	}

	private buildServerPayload(
		payload: EducationFormPayload,
	): EducationServerPayload {
		const serverPayload: EducationServerPayload = {
			institution: payload.institution,
			degree: payload.degree,
			durationLabel: payload.durationLabel,
			startDate: payload.startDate,
			endDate: payload.endDate,
			gpa: payload.gpa,
			description:
				payload.description && payload.description.trim().length > 0
					? payload.description.trim()
					: undefined,
			sortOrder: Number.parseInt(payload.sortOrder, 10) || 0,
			highlights: payload.highlights,
		};

		return serverPayload;
	}

	public async get(): Promise<AdminFormActionResult<EducationDTO | []>> {
		return this.execute<null, EducationDTO | []>(
			null,
			async () => {
				const profileId = await educationRepository.findRootProfileId();
				const education =
					await educationRepository.findFirstForProfileOrdered(profileId);

				if (!education) return [];

				return {
					id: education.id,
					institution: education.institution,
					degree: education.degree,
					durationLabel: education.durationLabel,
					startDate: education.startDate,
					endDate: education.endDate,
					gpa: education.gpa,
					description: education.description,
					highlights: this.normalizeHighlights(education.highlights),
					sortOrder: education.sortOrder,
				};
			},
			{
				activity: "get",
				successMessage: "Education fetched successfully",
				errorMessage: "Failed to fetch education",
			},
		);
	}

	public async create(
		data: EducationFormPayload,
	): Promise<AdminFormActionResult<EducationMutationResult>> {
		return this.execute<EducationFormPayload, EducationMutationResult>(
			data,
			async (payload) => {
				const profileId = await educationRepository.findRootProfileId();
				const serverPayload = this.buildServerPayload(payload);

				await educationRepository.createForProfile({
					profileId,
					...serverPayload,
				});

				return {
					success: true,
					message: "Education entry created successfully",
				};
			},
			{
				activity: "create",
				successMessage: "Education entry created successfully",
				errorMessage: "Failed to create education",
			},
		);
	}

	public async update(
		id: string,
		data: EducationFormPayload,
	): Promise<AdminFormActionResult<EducationMutationResult>> {
		return this.execute<
			EducationFormPayload & { id: string },
			EducationMutationResult
		>(
			{ ...data, id },
			async (payload) => {
				const serverPayload = this.buildServerPayload(payload);

				await educationRepository.updateById(payload.id, serverPayload);

				return {
					success: true,
					message: "Education entry updated successfully",
				};
			},
			{
				activity: "update",
				successMessage: "Education entry updated successfully",
				errorMessage: "Failed to update education",
			},
		);
	}
}

export const educationService = new EducationService();
