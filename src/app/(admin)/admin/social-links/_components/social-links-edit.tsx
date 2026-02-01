"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";
import type z from "zod";
import { updateSocialLinks } from "@/actions/social-links-actions";
import FormFileInput from "@/components/form/form-file-input";
import FormInput from "@/components/form/form-input";
import FormServerError from "@/components/form/form-server-error";
import FormSubmitButton from "@/components/form/form-submit-button";
import {
	FieldDescription,
	FieldGroup,
	FieldLegend,
	FieldSeparator,
	FieldSet,
} from "@/components/ui/field";
import useAdminForm from "@/hooks/use-admin-form";
import { SocialLinksFormSchema } from "@/schema/social-links-schema";

interface SocialLink {
	id: string;
	label: string;
	url: string;
	icon?: string | null;
	sortOrder: number;
	profileId?: string | null;
}

export default function SocialLinksEdit({
	socialLinks,
}: {
	socialLinks: SocialLink[];
}) {
	const form = useForm<z.infer<typeof SocialLinksFormSchema>>({
		mode: "onBlur",
		resolver: zodResolver(SocialLinksFormSchema),
		defaultValues: {
			gmailLabel:
				socialLinks.find((link) => link.label.toLowerCase().includes("gmail"))
					?.label || "",
			gmailUrl:
				socialLinks.find((link) => link.label.toLowerCase().includes("gmail"))
					?.url || "",
			gmailIcon: undefined,
			gmailSortOrder:
				socialLinks
					.find((link) => link.label.toLowerCase().includes("gmail"))
					?.sortOrder.toString() || "0",
			linkedinLabel:
				socialLinks.find((link) =>
					link.label.toLowerCase().includes("linkedin"),
				)?.label || "",
			linkedinUrl:
				socialLinks.find((link) =>
					link.label.toLowerCase().includes("linkedin"),
				)?.url || "",
			linkedinIcon: undefined,
			linkedinSortOrder:
				socialLinks
					.find((link) => link.label.toLowerCase().includes("linkedin"))
					?.sortOrder.toString() || "1",
			whatsappLabel:
				socialLinks.find((link) =>
					link.label.toLowerCase().includes("whatsapp"),
				)?.label || "",
			whatsappUrl:
				socialLinks.find((link) =>
					link.label.toLowerCase().includes("whatsapp"),
				)?.url || "",
			whatsappIcon: undefined,
			whatsappSortOrder:
				socialLinks
					.find((link) => link.label.toLowerCase().includes("whatsapp"))
					?.sortOrder.toString() || "2",
			messengerLabel:
				socialLinks.find((link) =>
					link.label.toLowerCase().includes("messenger"),
				)?.label || "",
			messengerUrl:
				socialLinks.find((link) =>
					link.label.toLowerCase().includes("messenger"),
				)?.url || "",
			messengerIcon: undefined,
			messengerSortOrder:
				socialLinks
					.find((link) => link.label.toLowerCase().includes("messenger"))
					?.sortOrder.toString() || "3",
		},
	});

	const { handleSubmit, isSubmitting, isDirty } = useAdminForm({
		form,
		action: (data) => updateSocialLinks(data, socialLinks),
		onSuccess: (result) => {
			toast.success(result.data?.message ?? result.message);
		},
		onError: (result) => {
			form.setError("root", {
				message:
					result.message ?? "An error occurred while saving. Please try again.",
			});
		},
	});

	return (
		<>
			<h1>Edit Social link</h1>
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
									inputProps={{
										placeholder: "Gmail",
										autoComplete: "off",
									}}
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
									inputProps={{
										placeholder: "mailto:you@example.com",
										autoComplete: "off",
									}}
								/>
							)}
						/>
						<Controller
							name="gmailIcon"
							control={form.control}
							render={({ field, fieldState }) => (
								<>
									<FormFileInput
										field={field}
										fieldState={fieldState}
										label="Icon (SVG/PNG)"
										className="mb-2"
										inputProps={{ accept: "image/*,image/svg+xml" }}
									/>
									{socialLinks.find((link) =>
										link.label.toLowerCase().includes("gmail"),
									)?.icon && (
										<FieldDescription>
											<span className="text-emerald-400">
												✓ Icon already exists
											</span>{" "}
											- Choose a new file to update
										</FieldDescription>
									)}
								</>
							)}
						/>
						<Controller
							name="gmailSortOrder"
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
								<>
									<FormFileInput
										field={field}
										fieldState={fieldState}
										label="Icon (SVG/PNG)"
										className="mb-2"
										inputProps={{ accept: "image/*,image/svg+xml" }}
									/>
									{socialLinks.find((link) =>
										link.label.toLowerCase().includes("linkedin"),
									)?.icon && (
										<FieldDescription>
											<span className="text-emerald-400">
												✓ Icon already exists
											</span>{" "}
											- Choose a new file to update
										</FieldDescription>
									)}
								</>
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
								<>
									<FormFileInput
										field={field}
										fieldState={fieldState}
										label="Icon (SVG/PNG)"
										className="mb-2"
										inputProps={{ accept: "image/*,image/svg+xml" }}
									/>
									{socialLinks.find((link) =>
										link.label.toLowerCase().includes("whatsapp"),
									)?.icon && (
										<FieldDescription>
											<span className="text-emerald-400">
												✓ Icon already exists
											</span>{" "}
											- Choose a new file to update
										</FieldDescription>
									)}
								</>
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
								<>
									<FormFileInput
										field={field}
										fieldState={fieldState}
										label="Icon (SVG/PNG)"
										className="mb-2"
										inputProps={{ accept: "image/*,image/svg+xml" }}
									/>
									{socialLinks.find((link) =>
										link.label.toLowerCase().includes("messenger"),
									)?.icon && (
										<FieldDescription>
											<span className="text-emerald-400">
												✓ Icon already exists
											</span>{" "}
											- Choose a new file to update
										</FieldDescription>
									)}
								</>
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
		</>
	);
}
