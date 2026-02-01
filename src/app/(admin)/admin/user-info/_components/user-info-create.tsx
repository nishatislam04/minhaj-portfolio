"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";
import type { z } from "zod";
import { submitUserInfoForm } from "@/actions/user-info-form-actions";
import FormInput from "@/components/form/form-input";
import FormServerError from "@/components/form/form-server-error";
import FormSubmitButton from "@/components/form/form-submit-button";
import FormTextArea from "@/components/form/form-textarea";
import useAdminForm from "@/hooks/use-admin-form";
import { UserInfoFormSchema } from "@/schema/user-info-form-schema";

export default function UserInfoCreate() {
	const form = useForm<z.infer<typeof UserInfoFormSchema>>({
		mode: "onBlur",
		resolver: zodResolver(UserInfoFormSchema),
		defaultValues: {
			firstName: "",
			lastName: "",
			email: "",
			title: "",
			bio: "",
			phone: "",
			locationLabel: "",
			locationLink: "",
			availability: "",
		},
	});

	const { handleSubmit, isSubmitting, isDirty } = useAdminForm({
		form,
		action: submitUserInfoForm,
		resetOnSuccess: true,
		onSuccess: (result, { router }) => {
			const message =
				result.data?.message ??
				result.message ??
				"User info submitted successfully";
			toast.success(message);
			router.refresh();
		},
		onError: (result, { form }) => {
			form.setError("root", {
				message:
					result.message ?? "An error occurred while saving. Please try again.",
			});
		},
	});

	return (
		<form onSubmit={handleSubmit}>
			<Controller
				name="firstName"
				control={form.control}
				render={({ field, fieldState }) => (
					<FormInput
						field={field}
						fieldState={fieldState}
						label="First Name"
						className="mb-8"
						inputProps={{
							placeholder: "Enter your first name",
							autoComplete: "first-name",
						}}
					/>
				)}
			/>
			<Controller
				name="lastName"
				control={form.control}
				render={({ field, fieldState }) => (
					<FormInput
						field={field}
						fieldState={fieldState}
						label="Last Name"
						className="mb-8"
						inputProps={{
							placeholder: "Enter your last name",
							autoComplete: "name",
						}}
					/>
				)}
			/>
			<Controller
				name="email"
				control={form.control}
				render={({ field, fieldState }) => (
					<FormInput
						field={field}
						fieldState={fieldState}
						label="Email"
						className="mb-8"
						inputProps={{
							placeholder: "Enter your email",
							autoComplete: "email",
						}}
					/>
				)}
			/>
			<Controller
				name="title"
				control={form.control}
				render={({ field, fieldState }) => (
					<FormInput
						field={field}
						fieldState={fieldState}
						label="Title"
						className="mb-8 -space-y-1"
						description="Enter your title (Designation)."
						inputProps={{
							placeholder: "Enter your title",
							autoComplete: "title",
						}}
					/>
				)}
			/>
			<Controller
				name="bio"
				control={form.control}
				render={({ field, fieldState }) => (
					<FormTextArea
						field={field}
						fieldState={fieldState}
						label="Bio"
						className="mb-8"
						textareaProps={{
							placeholder: "Enter your bio",
							autoComplete: "bio",
						}}
					/>
				)}
			/>
			<Controller
				name="phone"
				control={form.control}
				render={({ field, fieldState }) => (
					<FormInput
						field={field}
						fieldState={fieldState}
						label="Phone Number"
						className="mb-8"
						inputProps={{
							placeholder: "Enter your phone number",
							autoComplete: "phone",
						}}
					/>
				)}
			/>
			<Controller
				name="locationLabel"
				control={form.control}
				render={({ field, fieldState }) => (
					<FormInput
						field={field}
						fieldState={fieldState}
						label="Location Label"
						className="mb-8 -space-y-1"
						description="Enter location label (address name)."
						inputProps={{
							placeholder: "Enter location label",
							autoComplete: "location-label",
						}}
					/>
				)}
			/>
			<Controller
				name="locationLink"
				control={form.control}
				render={({ field, fieldState }) => (
					<FormInput
						field={field}
						fieldState={fieldState}
						label="Location Link"
						className="mb-8 -space-y-1"
						description="Enter location link(google map link)."
						inputProps={{
							placeholder: "Enter location link",
							autoComplete: "location-link",
						}}
					/>
				)}
			/>
			<Controller
				name="availability"
				control={form.control}
				render={({ field, fieldState }) => (
					<FormInput
						field={field}
						fieldState={fieldState}
						label="Available"
						className="mb-8 -space-y-1"
						description="Enter availability (e.g., Available, Not Available)."
						inputProps={{
							placeholder: "Enter availability",
							autoComplete: "availability",
						}}
					/>
				)}
			/>

			{/* Server error left-aligned, button centered */}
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
