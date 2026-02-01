import type { AppRouterInstance } from "next/dist/shared/lib/app-router-context.shared-runtime";
import type { FieldValues, UseFormReturn } from "react-hook-form";

// Common success result shape used by admin forms
export interface AdminFormSuccessResult<TData = unknown> {
	success: true;
	message?: string;
	data?: TData & { message?: string };
}

// Shared base for all error results to support simple `result.message ?? result.data?.message` usage
interface AdminFormErrorResultBase {
	success: false;
	message?: string;
	data?: { message?: string };
}

// Validation error result from safeServerAction
export interface AdminFormValidationErrorResult
	extends AdminFormErrorResultBase {
	type: "validation";
	fieldErrors: Record<string, string[]>;
}

// Generic server error result with optional field-level error
export interface AdminFormServerErrorDetail {
	field?: string;
	code?: string;
	// Allow extra metadata without enforcing structure
	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	[key: string]: any;
}

export interface AdminFormServerErrorResult extends AdminFormErrorResultBase {
	type: "server-error";
	message: string;
	error: AdminFormServerErrorDetail;
}

export type AdminFormErrorResult =
	| AdminFormValidationErrorResult
	| AdminFormServerErrorResult;

export type AdminFormActionResult<TData = unknown> =
	| AdminFormSuccessResult<TData>
	| AdminFormErrorResult;

export interface AdminFormHelpers<TValues extends FieldValues> {
	form: UseFormReturn<TValues>;
	router: AppRouterInstance;
}

export interface UseAdminFormOptions<
	TValues extends FieldValues,
	TData = unknown,
> {
	form: UseFormReturn<TValues>;
	action: (values: TValues) => Promise<AdminFormActionResult<TData>>;
	/**
	 * When true, form.reset() is called automatically on success.
	 */
	resetOnSuccess?: boolean;
	/**
	 * Optional callback for successful submission.
	 * Use this for side effects like toasts, redirects, or cache refresh.
	 */
	onSuccess?: (
		result: AdminFormSuccessResult<TData>,
		helpers: AdminFormHelpers<TValues>,
	) => void | Promise<void>;
	/**
	 * Optional callback for failed submission.
	 * Use this for extra error handling beyond default field + root errors.
	 */
	onError?: (
		result: AdminFormErrorResult,
		helpers: AdminFormHelpers<TValues>,
	) => void | Promise<void>;
}
