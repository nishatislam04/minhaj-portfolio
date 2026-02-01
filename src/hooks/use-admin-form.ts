import { useRouter } from "next/navigation";
import type {
	FieldValues,
	Path,
	SubmitErrorHandler,
	SubmitHandler,
} from "react-hook-form";
import type {
	AdminFormActionResult,
	AdminFormErrorResult,
	AdminFormHelpers,
	AdminFormSuccessResult,
	UseAdminFormOptions,
} from "@/types/admin-form";

export default function useAdminForm<
	TValues extends FieldValues,
	TData = unknown,
>(options: UseAdminFormOptions<TValues, TData>) {
	const { form, action, resetOnSuccess = false, onSuccess, onError } = options;
	const router = useRouter();

	// Internal helper to handle server action response
	const handleResult = async (
		result: AdminFormActionResult<TData>,
	): Promise<void> => {
		const helpers: AdminFormHelpers<TValues> = { form, router };

		if (!result.success) {
			// Map validation errors into individual field errors
			if (result.type === "validation" && result.fieldErrors) {
				Object.entries(result.fieldErrors).forEach(([field, messages]) => {
					form.setError(field as Path<TValues>, {
						message: messages.join(", "),
					});
				});
			}

			// Map server error to specific field if provided
			if (result.type === "server-error" && result.error?.field) {
				form.setError(result.error.field as Path<TValues>, {
					message: result.message,
				});
			} else if (result.type === "server-error") {
				// Fallback to root-level error message
				form.setError("root" as Path<TValues>, {
					message: result.message,
				});
			}

			if (onError) {
				await onError(result as AdminFormErrorResult, helpers);
			}
			return;
		}

		// Successful submission path
		if (resetOnSuccess) {
			form.reset();
		}

		if (onSuccess) {
			await onSuccess(result as AdminFormSuccessResult<TData>, helpers);
		}
	};

	// Wrap react-hook-form submit with shared handler
	const onValid: SubmitHandler<TValues> = async (values) => {
		// Clear any previous root error before submitting
		form.clearErrors();
		const result = await action(values);
		await handleResult(result);
	};

	const onInvalid: SubmitErrorHandler<TValues> = () => {
		// No-op: field-level validation errors are already in form state
	};

	const handleSubmit = form.handleSubmit(onValid, onInvalid);
	const { isSubmitting, isDirty } = form.formState;

	return {
		handleSubmit,
		isSubmitting,
		isDirty,
	};
}
