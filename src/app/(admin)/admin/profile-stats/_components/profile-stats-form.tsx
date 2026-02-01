"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";
import type { z } from "zod";
import { createProfileStats } from "@/actions/profile-stats-actions";
import FormInput from "@/components/form/form-input";
import FormResetButton from "@/components/form/form-reset-button";
import FormSubmitButton from "@/components/form/form-submit-button";
import useAdminForm from "@/hooks/use-admin-form";
import {
	type ProfileStatsFormInput,
	ProfileStatsFormSchema,
} from "@/schema/profile-stats-schema";

interface ProfileStatsFormProps {
	stats: {
		id: string;
		experienceLabel: string | null;
		projectsCompletedLabel: string | null;
		technologiesLabel: string | null;
		clientSatisfactionLabel: string | null;
	};
}

export default function ProfileStatsForm({ stats }: ProfileStatsFormProps) {
	const router = useRouter();
	const form = useForm<ProfileStatsFormInput>({
		mode: "onBlur",
		defaultValues: {
			experienceLabel: stats.experienceLabel ?? "",
			projectsCompletedLabel: stats.projectsCompletedLabel ?? "",
			technologiesLabel: stats.technologiesLabel ?? "",
			clientSatisfactionLabel: stats.clientSatisfactionLabel ?? "",
		},
		resolver: zodResolver(ProfileStatsFormSchema),
	});

	const { handleSubmit, isDirty, isSubmitting } = useAdminForm({
		form,
		action: (data) => createProfileStats(data),
		resetOnSuccess: true,
		onSuccess: (result, { router }) => {
			toast.success(
				result.data?.message ?? "Profile stats updated successfully",
			);
			router.refresh();
		},
		onError: (result) => {
			toast.error(
				result.data?.message ??
					"An error occurred. Please try again later or contact support.",
			);
		},
	});

	return (
		<form onSubmit={handleSubmit} className="space-y-8">
			<Controller
				name="experienceLabel"
				control={form.control}
				render={({ field, fieldState }) => (
					<FormInput
						field={field}
						fieldState={fieldState}
						label="Experience label"
						description="Displayed years of experience (e.g. &quot;1+&quot;, &quot;3+ years&quot;)."
						className="mb-6"
						inputProps={{ placeholder: "1+" }}
						errorClassName="text-red-500 -mt-1"
					/>
				)}
			/>

			<Controller
				name="projectsCompletedLabel"
				control={form.control}
				render={({ field, fieldState }) => (
					<FormInput
						field={field}
						fieldState={fieldState}
						label="Projects completed label"
						description="Total shipped projects (e.g. &quot;10+&quot;, &quot;25 completed&quot;)."
						className="mb-6"
						inputProps={{ placeholder: "10+" }}
					/>
				)}
			/>

			<Controller
				name="technologiesLabel"
				control={form.control}
				render={({ field, fieldState }) => (
					<FormInput
						field={field}
						fieldState={fieldState}
						label="Technologies label"
						description="Total technologies used (e.g. &quot;50+&quot;, &quot;30 tools&quot;)."
						className="mb-6"
						inputProps={{ placeholder: "50+" }}
					/>
				)}
			/>

			<Controller
				name="clientSatisfactionLabel"
				control={form.control}
				render={({ field, fieldState }) => (
					<FormInput
						field={field}
						fieldState={fieldState}
						label="Client satisfaction label"
						description="Perceived satisfaction metric (e.g. &quot;100%&quot;, &quot;5.0 rating&quot;)."
						className="mb-6"
						inputProps={{ placeholder: "100%" }}
					/>
				)}
			/>

			{form.formState.errors.root && (
				<p className="text-red-500 text-sm">
					{form.formState.errors.root.message}
				</p>
			)}

			<div className="flex items-center justify-end gap-3 pt-4">
				<FormResetButton
					isSubmitting={isSubmitting}
					isDirty={isDirty}
					handler={() => form.reset()}
				/>
				<FormSubmitButton isSubmitting={isSubmitting} isDirty={isDirty} />
			</div>
		</form>
	);
}
