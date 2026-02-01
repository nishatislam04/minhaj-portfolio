"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";
import type z from "zod";
import { createSocialLinks } from "@/actions/social-links-actions";
import FormFileInput from "@/components/form/form-file-input";
import FormInput from "@/components/form/form-input";
import FormServerError from "@/components/form/form-server-error";
import FormSubmitButton from "@/components/form/form-submit-button";
import {
	Field,
	FieldDescription,
	FieldError,
	FieldGroup,
	FieldLabel,
	FieldLegend,
	FieldSeparator,
	FieldSet,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import useAdminForm from "@/hooks/use-admin-form";
import { SocialLinksFormSchema } from "@/schema/social-links-schema";
export default function SocialLinksCreate() {
	const form = useForm<z.infer<typeof SocialLinksFormSchema>>({
		mode: "onBlur",
		resolver: zodResolver(SocialLinksFormSchema),
		defaultValues: {
			gmailLabel: "",
			gmailUrl: "",
			gmailIcon: undefined,
			gmailSortOrder: "0",
			linkedinLabel: "",
			linkedinUrl: "",
			linkedinIcon: undefined,
			linkedinSortOrder: "1",
			whatsappLabel: "",
			whatsappUrl: "",
			whatsappIcon: undefined,
			whatsappSortOrder: "2",
			messengerLabel: "",
			messengerUrl: "",
			messengerIcon: undefined,
			messengerSortOrder: "3",
		},
	});

	const { handleSubmit, isSubmitting, isDirty } = useAdminForm({
		form,
		action: createSocialLinks,
		resetOnSuccess: true,
		onSuccess: (result, { router }) => {
			toast.success(
				result.data?.message ??
					result.message ??
					"Social links created successfully",
			);
			router.push("/admin/social-links");
		},
		onError: (result, { form }) => {
			form.setError("root", {
				message:
					result.message ??
					result.data?.message ??
					"Failed to create social links",
			});
		},
	});

	return (
		<form onSubmit={handleSubmit} className="space-y-8">
			<FieldSet className="mt-8">
				<FieldLegend>Gmail</FieldLegend>
				<FieldDescription>
					Enter details for Gmail contact link.
				</FieldDescription>
				<FieldGroup>
					<Controller
						name="gmailLabel"
						control={form.control}
						render={({ field, fieldState }) => (
							<FormInput
								field={field}
								fieldState={fieldState}
								label="Label"
								inputProps={{ placeholder: "Gmail" }}
							/>
						)}
					/>
					<Controller
						name="gmailUrl"
						control={form.control}
						render={({ field, fieldState }) => (
							<FormInput
								field={field}
								fieldState={fieldState}
								label="URL"
								inputProps={{ placeholder: "mailto:you@example.com" }}
							/>
						)}
					/>
					<Controller
						name="gmailIcon"
						control={form.control}
						render={({ field, fieldState }) => (
							<FormFileInput
								field={field}
								fieldState={fieldState}
								label="Icon (SVG/PNG)"
								className="mb-8"
								inputProps={{ accept: "image/*,image/svg+xml" }}
							/>
						)}
					/>
					<Controller
						name="gmailSortOrder"
						control={form.control}
						render={({ field, fieldState }) => (
							<Field className="mb-8" data-invalid={fieldState.invalid}>
								<FieldLabel
									className="-mb-1 text-gray-300/90 text-lg"
									htmlFor={field.name}
								>
									Sort order
								</FieldLabel>
								<Input
									{...field}
									id={field.name}
									aria-invalid={fieldState.invalid}
									type="text"
								/>
								{fieldState.invalid && (
									<FieldError
										className="-mt-1 text-red-500"
										errors={[fieldState.error]}
									/>
								)}
							</Field>
						)}
					/>
				</FieldGroup>
			</FieldSet>
			<FieldSeparator />
			<FieldSet className="mt-8">
				<FieldLegend>LinkedIn</FieldLegend>
				<FieldDescription>
					Enter details for LinkedIn profile link.
				</FieldDescription>
				<FieldGroup>
					<Controller
						name="linkedinLabel"
						control={form.control}
						render={({ field, fieldState }) => (
							<FormInput
								field={field}
								fieldState={fieldState}
								label="Label"
								inputProps={{
									placeholder: "LinkedIn",
									autoComplete: "off",
								}}
							/>
						)}
					/>
					<Controller
						name="linkedinUrl"
						control={form.control}
						render={({ field, fieldState }) => (
							<FormInput
								field={field}
								fieldState={fieldState}
								label="URL"
								inputProps={{
									placeholder: "https://www.linkedin.com/in/username",
									autoComplete: "off",
								}}
							/>
						)}
					/>
					<Controller
						name="linkedinIcon"
						control={form.control}
						render={({ field, fieldState }) => (
							<FormFileInput
								field={field}
								fieldState={fieldState}
								label="Icon (SVG/PNG)"
								className="mb-8"
								inputProps={{ accept: "image/*,image/svg+xml" }}
							/>
						)}
					/>
					<Controller
						name="linkedinSortOrder"
						control={form.control}
						render={({ field, fieldState }) => (
							<FormInput
								field={field}
								fieldState={fieldState}
								label="Sort order"
								inputProps={{ type: "text" }}
							/>
						)}
					/>
				</FieldGroup>
			</FieldSet>

			<FieldSeparator />
			<FieldSet className="mt-8">
				<FieldLegend>WhatsApp</FieldLegend>
				<FieldDescription>Enter details for WhatsApp link.</FieldDescription>
				<FieldGroup>
					<Controller
						name="whatsappLabel"
						control={form.control}
						render={({ field, fieldState }) => (
							<FormInput
								field={field}
								fieldState={fieldState}
								label="Label"
								inputProps={{
									placeholder: "WhatsApp",
									autoComplete: "off",
								}}
							/>
						)}
					/>
					<Controller
						name="whatsappUrl"
						control={form.control}
						render={({ field, fieldState }) => (
							<FormInput
								field={field}
								fieldState={fieldState}
								label="URL"
								inputProps={{
									placeholder: "https://wa.me/8801XXXXXXXXX",
									autoComplete: "off",
								}}
							/>
						)}
					/>
					<Controller
						name="whatsappIcon"
						control={form.control}
						render={({ field, fieldState }) => (
							<FormFileInput
								field={field}
								fieldState={fieldState}
								label="Icon (SVG/PNG)"
								className="mb-8"
								inputProps={{ accept: "image/*,image/svg+xml" }}
							/>
						)}
					/>
					<Controller
						name="whatsappSortOrder"
						control={form.control}
						render={({ field, fieldState }) => (
							<FormInput
								field={field}
								fieldState={fieldState}
								label="Sort order"
								inputProps={{ type: "text" }}
							/>
						)}
					/>
				</FieldGroup>
			</FieldSet>

			<FieldSeparator />
			<FieldSet className="mt-8">
				<FieldLegend>Messenger</FieldLegend>
				<FieldDescription>
					Enter details for Facebook Messenger link.
				</FieldDescription>
				<FieldGroup>
					<Controller
						name="messengerLabel"
						control={form.control}
						render={({ field, fieldState }) => (
							<FormInput
								field={field}
								fieldState={fieldState}
								label="Label"
								inputProps={{
									placeholder: "Messenger",
									autoComplete: "off",
								}}
							/>
						)}
					/>
					<Controller
						name="messengerUrl"
						control={form.control}
						render={({ field, fieldState }) => (
							<FormInput
								field={field}
								fieldState={fieldState}
								label="URL"
								inputProps={{
									placeholder: "https://m.me/username",
									autoComplete: "off",
								}}
							/>
						)}
					/>
					<Controller
						name="messengerIcon"
						control={form.control}
						render={({ field, fieldState }) => (
							<FormFileInput
								field={field}
								fieldState={fieldState}
								label="Icon (SVG/PNG)"
								className="mb-8"
								inputProps={{ accept: "image/*,image/svg+xml" }}
							/>
						)}
					/>
					<Controller
						name="messengerSortOrder"
						control={form.control}
						render={({ field, fieldState }) => (
							<FormInput
								field={field}
								fieldState={fieldState}
								label="Sort order"
								inputProps={{ type: "text" }}
							/>
						)}
					/>
				</FieldGroup>
			</FieldSet>

			{/* Server error and button layout */}
			<div className="grid w-full grid-cols-3 items-center">
				{/* Left column: error */}
				<div className="flex justify-start">
					<FormServerError form={form} />
				</div>

				{/* Center column: button */}
				<div className="flex justify-center">
					<FormSubmitButton isSubmitting={isSubmitting} isDirty={isDirty} />
				</div>

				<div />
			</div>
		</form>
	);
}
