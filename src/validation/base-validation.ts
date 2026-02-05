import type { z } from "zod";

import type {
	AdminFormActionResult,
	AdminFormValidationErrorResult,
} from "@/types/admin-form";

type ValidationSuccess<TData> = {
	success: true;
	data: TData;
};

type ValidationFailure = {
	success: false;
	error: AdminFormValidationErrorResult;
};

export type ValidationResult<TData> =
	| ValidationSuccess<TData>
	| ValidationFailure;

export abstract class BaseValidation<TSchema extends z.ZodTypeAny> {
	protected abstract readonly schema: TSchema;

	protected constructor(private readonly contextLabel: string) {}

	validate(data: unknown): ValidationResult<z.output<TSchema>> {
		return this.validateWithSchema("default", this.schema, data);
	}

	protected validateWithSchema<TSpecificSchema extends z.ZodTypeAny>(
		activity: string,
		schema: TSpecificSchema,
		data: unknown,
	): ValidationResult<z.output<TSpecificSchema>> {
		this.log(`validate:${activity}:start`, { context: this.contextLabel });
		const parseResult = schema.safeParse(data);

		if (!parseResult.success) {
			this.logError(`validate:${activity}:error`, parseResult.error.issues);
			return {
				success: false,
				error: this.buildValidationError(parseResult.error, activity),
			};
		}

		this.log(`validate:${activity}:success`, { context: this.contextLabel });
		return {
			success: true,
			data: parseResult.data,
		};
	}

	protected buildValidationError(
		error: z.ZodError,
		activity: string,
	): AdminFormValidationErrorResult {
		const fieldErrors: Record<string, string[]> = {};

		for (const issue of error.issues) {
			const pathKey = issue.path.length ? issue.path.join(".") : "root";
			if (!fieldErrors[pathKey]) fieldErrors[pathKey] = [];
			fieldErrors[pathKey].push(issue.message);
		}

		return {
			success: false,
			type: "validation",
			message: `Validation failed (${activity})`,
			fieldErrors,
			data: { message: `Validation failed (${activity})` },
		};
	}

	protected log(activity: string, details?: unknown) {
		console.log(`[Validation][${this.contextLabel}] ${activity}`, details);
	}

	protected logError(activity: string, details?: unknown) {
		console.error(`[Validation][${this.contextLabel}] ${activity}`, details);
	}
}

export type ValidationResponse<TData> = AdminFormActionResult<TData>;
