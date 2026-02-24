import type { AdminFormActionResult } from "@/types/admin-form";
import type { ClientError } from "@/utils/error";

interface ServiceContext<TInput, TResult extends object> {
	input: TInput;
	result?: TResult;
}

interface ExecuteOptions {
	activity?: string;
	successMessage?: string;
	errorMessage?: string;
}

export abstract class BaseService {
	protected constructor(private readonly contextLabel: string) {}

	protected async execute<TInput, TResult extends object>(
		input: TInput,
		handler: (data: TInput) => Promise<TResult>,
		options: ExecuteOptions = {},
	): Promise<AdminFormActionResult<TResult>> {
		const { activity = "default", successMessage } = options;
		const context: ServiceContext<TInput, TResult> = { input };
		try {
			this.log(`execute:${activity}:start`, { input });
			const prepared = await this.beforeExecute(context, activity);
			const result = await handler(prepared);
			context.result = result;
			const finalResult = await this.afterExecute(context, result, activity);
			this.log(`execute:${activity}:success`, {
				input: prepared,
				result: finalResult,
			});
			return {
				success: true,
				message: successMessage ?? this.successMessage(activity),
				data: finalResult,
			};
		} catch (error) {
			this.logError(`execute:${activity}:error`, error);
			const clientError = error as ClientError;
			return {
				success: false,
				type: "server-error",
				message: clientError.message,
				data: { message: clientError.message },
				error: {
					type: clientError.type,
					code: clientError.code,
					status: clientError.status,
					field: clientError.field,
				},
			};
		}
	}

	protected async beforeExecute<TInput, TResult extends object>(
		context: ServiceContext<TInput, TResult>,
		activity: string,
	): Promise<TInput> {
		this.log(`beforeExecute:${activity}`, context);
		return context.input;
	}

	protected async afterExecute<TInput, TResult extends object>(
		context: ServiceContext<TInput, TResult>,
		result: TResult,
		activity: string,
	): Promise<TResult> {
		this.log(`afterExecute:${activity}`, context);
		return result;
	}

	protected successMessage(activity: string) {
		return `${this.contextLabel} ${activity} succeeded`.trim();
	}

	protected errorMessage(activity: string) {
		return `${this.contextLabel} ${activity} failed`.trim();
	}

	protected log(activity: string, details?: unknown) {
		console.log(`[Service][${this.contextLabel}] ${activity}`, details);
	}

	protected logError(activity: string, details?: unknown) {
		console.error(`[Service][${this.contextLabel}] ${activity}`, details);
	}
}
